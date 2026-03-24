
const Engine = Matter.Engine;
const World = Matter.World;
const Body = Matter.Body;
const Bodies = Matter.Bodies;
const Events = Matter.Events;
const Composite = Matter.Composite;

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const clearBtn = document.getElementById('clearBtn');
const togglePhysicsBtn = document.getElementById('togglePhysicsBtn');
const statusDiv = document.getElementById('status');
const tiltDot = document.getElementById('tiltDot');

const engine = Engine.create();
const world = engine.world;
world.gravity.y = 0.5;

let ground, leftWall, rightWall;

function createWalls() {
    if (ground) World.remove(world, [ground, leftWall, rightWall]);
    
    ground = Bodies.rectangle(canvas.width / 2, canvas.height + 50, canvas.width + 200, 100, { isStatic: true, friction: 0.1 });
    leftWall = Bodies.rectangle(-50, canvas.height / 2, 100, canvas.height + 200, { isStatic: true, friction: 0.1 });
    rightWall = Bodies.rectangle(canvas.width + 50, canvas.height / 2, 100, canvas.height + 200, { isStatic: true, friction: 0.1 });
    
    World.add(world, [ground, leftWall, rightWall]);
}

createWalls();

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 80;
    createWalls();
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const letterBodies = [];
const letterData = new Map();
const textHistory = [];

let physicsEnabled = true;
let letterScale = 2.0;

let tiltX = 0;
let tiltY = 0;
let accelX = 0;
let accelY = 0;
let accelZ = 0;

if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        tiltX = e.beta || 0; 
        tiltY = e.gamma || 0; 
        updateTiltIndicator(tiltY, tiltX);
    }, true);
}

if (window.DeviceMotionEvent) {
    let lastShakeTime = 0;
    let shakeThreshold = 25;

    window.addEventListener('devicemotion', (e) => {
        const acc = e.accelerationIncludingGravity;
        accelX = acc.x || 0;
        accelY = acc.y || 0;
        accelZ = acc.z || 0;

        const acceleration = Math.sqrt(accelX * accelX + accelY * accelY + accelZ * accelZ);
        const now = Date.now();

        if (acceleration > shakeThreshold && now - lastShakeTime > 500) {
            lastShakeTime = now;
            clearAllLetters();
            statusDiv.textContent = '🎯 SHAKEN!';
        }
    }, true);
}

function updateTiltIndicator(x, y) {
    const maxTilt = 45;
    const offsetX = (x / maxTilt) * 20;
    const offsetY = (y / maxTilt) * 20;
    tiltDot.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
}

function createLetter(char, x = null, y = null) {
    if (x === null) x = Math.random() * (canvas.width - 200) + 100;
    if (y === null) y = -100;

    const size = 30 * letterScale;
    const hue = (char.charCodeAt(0) * 15) % 360;
    const letter = Bodies.rectangle(x, y, size, size, {
        restitution: 0.8,
        friction: 0.1,
        frictionAir: 0.01,
        label: 'letter',
    });

    World.add(world, letter);
    letterBodies.push(letter);
    letterData.set(letter.id, {
        char: char,
        size: size,
        hue: hue,
        createdAt: Date.now(),
    });

    textHistory.push(char);
    return letter;
}

function clearAllLetters() {
    letterBodies.forEach(body => {
        World.remove(world, body);
        letterData.delete(body.id);
    });
    letterBodies.length = 0;
    textHistory.length = 0;
}

function removeOffscreenLetters() {
    for (let i = letterBodies.length - 1; i >= 0; i--) {
        const body = letterBodies[i];
        if (body.position.y > canvas.height + 100 || 
            body.position.x < -100 || 
            body.position.x > canvas.width + 100) {
            World.remove(world, body);
            letterData.delete(body.id);
            letterBodies.splice(i, 1);
            textHistory.pop();
        }
    }
}

function applyTiltForce() {
    if (!physicsEnabled) return;

    const tiltForceX = (tiltY / 45) * 0.0005;
    const tiltForceY = (tiltX / 45) * 0.0005;

    letterBodies.forEach(body => {
        Body.applyForce(body, body.position, {
            x: tiltForceX,
            y: tiltForceY,
        });
    });
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    letterBodies.forEach(body => {
        const data = letterData.get(body.id);
        if (!data) return;

        const x = body.position.x;
        const y = body.position.y;
        const angle = body.angle;
        const size = data.size;
        const hue = data.hue || 200;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        const gradient = ctx.createLinearGradient(-size/2, -size/2, size/2, size/2);
        gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, 0.9)`);
        gradient.addColorStop(1, `hsla(${hue}, 80%, 40%, 0.9)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(-size/2, -size/2, size, size);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-size/2, -size/2, size, size);

        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        ctx.fillStyle = 'white';
        ctx.font = `bold ${size * 0.7}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(data.char.toUpperCase(), 0, 0);

        ctx.restore();
    });

    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    const text = textHistory.join('');
    const displayText = text.length > 60 ? '...' + text.slice(-60) : text;
    ctx.fillText('Text: ' + displayText, 10, canvas.height - 10);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = '12px Arial';
    const physicsInfo = `Physics: ${physicsEnabled ? 'ON' : 'OFF'} | Bodies: ${letterBodies.length} | FPS: ${Math.round(1000/16)}`;
    ctx.fillText(physicsInfo, canvas.width - 300, canvas.height - 10);
}

function animate() {
    if (physicsEnabled) {
        applyTiltForce();
        Engine.update(engine);
        removeOffscreenLetters();
    }

    render();
    requestAnimationFrame(animate);
}

window.addEventListener('keydown', (e) => {
    if (e.key.length > 1) {
        if (e.key === 'Backspace' && letterBodies.length > 0) {
            const lastBody = letterBodies.pop();
            World.remove(world, lastBody);
            letterData.delete(lastBody.id);
            textHistory.pop();
        }
        return;
    }

    createLetter(e.key);
    statusDiv.textContent = `Letter: ${e.key} | Bodies: ${letterBodies.length}`;
});

clearBtn.addEventListener('click', () => {
    clearAllLetters();
    statusDiv.textContent = 'Canvas cleared!';
});

togglePhysicsBtn.addEventListener('click', () => {
    physicsEnabled = !physicsEnabled;
    togglePhysicsBtn.textContent = physicsEnabled ? 'Disable Physics' : 'Enable Physics';
    statusDiv.textContent = `Physics ${physicsEnabled ? 'enabled' : 'disabled'}`;
});

if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {

    document.body.appendChild(document.createElement('p')).innerText = '⚠️ Tap here to enable motion controls (iOS)';
    document.addEventListener('click', () => {
        DeviceOrientationEvent.requestPermission()
            .then(permissionState => {
                if (permissionState === 'granted') {
                    statusDiv.textContent = '✅ Motion controls enabled!';
                }
            })
            .catch(console.error);
    }, { once: true });
} else {
    statusDiv.textContent = '✅ Ready to type!';
}

animate();
