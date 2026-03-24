# 🎯 Gravity-Based Keyboard

An experimental web app where **letters have physical weight** and fall like blocks. Typing becomes a visceral, tactile experience where you must carefully consider your words—because deleting them requires physical interaction.

## 🎨 Concept

The traditional keyboard is too frictionless. We type without thinking. This project reimagines text input as a **physical system** where:

- ⌨️ **Letters drop from above** when you type—they're real objects with mass and gravity
- 💫 **They tumble and bounce** as they fall, reflecting the weight of your words
- 📱 **Shake your device or tilt your screen** to make characters slide off—deletion isn't just a keypress, it's an *action*
- 🌊 **Gravity and physics govern everything**—the interface responds to real-world forces

## 🚀 Features

### Core Mechanics
- **Physics-based letters** using Matter.js library
- **Gravity simulation** with realistic collision detection
- **Keyboard input** - type any letter and watch it drop
- **Backspace support** - delete the last letter individually
- **Clear button** - instantly clear the canvas

### Motion Controls

#### Device Tilt (Accelerometer)
- **Tilt your device left/right** to push letters across the screen
- **Tilt forward/backward** to apply directional force
- Real-time tilt indicator shows your device orientation
- Works on mobile phones and laptops with motion sensors

#### Shake Detection
- **Shake your device vigorously** to clear all letters at once
- Intentional & satisfying—deletion is a *real action*
- Includes cooldown to prevent accidental triggers

### Visual Design
- Modern gradient background with deep purples and blues
- Glowing letter blocks with shadows and depth effects
- Grid background for spatial reference
- Real-time stats: letter count, physics state, FPS
- Running text history display

## 📱 How to Use

### Desktop
1. Open `index.html` in your browser
2. **Type** - letters fall from the top
3. **Backspace** - delete the last letter
4. **Clear Canvas** - button to wipe everything
5. **Toggle Physics** - freeze/unfreeze gravity

### Mobile (with motion support)
1. Open on iOS or Android with motion sensors
2. **Type** - watch letters drop
3. **Tilt device** - letters slide in that direction
4. **Shake device** - clear all letters at once
5. **Permission prompt** - grant motion sensor access when prompted

## 🎮 Controls

| Action | Effect |
|--------|--------|
| Any letter key | Letter drops from top |
| Backspace | Remove last letter |
| Device tilt | Push letters across screen |
| Device shake | Clear canvas |
| Clear Canvas button | Remove all letters |
| Toggle Physics button | Enable/disable gravity |

## 🔧 Technical Stack

- **HTML5 Canvas** - 2D rendering
- **Matter.js** - 2D physics engine (gravity, collisions, forces) - v0.19.0 (included locally)
- **Vanilla JavaScript** - No frameworks, pure JS
- **Device Orientation API** - Motion/tilt detection
- **Device Motion API** - Accelerometer/shake detection

## 🎯 Why This Matters

This is more than a gimmick. The friction of *physical deletion* encourages:
- **Thoughtful typing** - you think twice before typing nonsense
- **Embodied interaction** - your whole body is involved, not just fingers
- **Playful engagement** - computing becomes tactile and fun
- **Breaking habits** - the familiar becomes strange and new again

## 📋 Physics Parameters (Tweak These)

Edit `app.js` to customize:

```javascript
// Gravity strength
world.gravity.y = 1;  // Higher = faster falling

// Letter physical properties
restitution: 0.5,     // Bounciness (0-1)
friction: 0.3,        // Surface friction
frictionAir: 0.02,    // Air resistance

// Tilt force multiplier
const tiltForceX = (tiltY / 45) * 0.0005;

// Shake threshold
let shakeThreshold = 25;

// Letter scale
let letterScale = 0.8;
```

## 🌐 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Canvas rendering | ✅ | ✅ | ✅ | ✅ |
| Matter.js physics | ✅ | ✅ | ✅ | ✅ |
| Device Orientation | ✅ | ⚠️ Limited | ⚠️ iOS 13+ | ✅ |
| Device Motion | ✅ | ❌ | ⚠️ iOS 13+ | ✅ |

**Note:** Device motion features work best on smartphones and tablets. Desktop computers require appropriate hardware.

## 🎓 Learning Points

This project demonstrates:
- Canvas 2D API for custom rendering
- Matter.js physics engine integration
- Event-driven architecture (input handling)
- Device sensors API (motion, orientation)
- Real-time animation and performance optimization
- Responsive UI design

## 🚀 Future Enhancements

- [ ] Word boundaries - shake to delete words, not all letters
- [ ] Sound effects - each letter has a unique drop sound
- [ ] Multiplayer - share canvas with others
- [ ] AI interaction - letters respond to your emotional state
- [ ] Save/load - persist your word compositions
- [ ] Mobile AR - project letters onto real world
- [ ] Voice input - speak and watch letters appear

## 📄 License

Free to use, modify, and share. This is an experimental project meant to explore alternative interfaces for creative expression.

---

**Made with 💜 as an exploration in alternative UI/UX design**