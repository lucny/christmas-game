# Copilot Instructions - Falls Game

## Project Overview
This is a p5.js-based falling objects game where a player catches different types of falling objects (snowflakes, raindrops, soot). The game uses object-oriented programming with inheritance for different falling object types.

## Architecture

### Class Hierarchy
- `FallingObject` (base class in `classes/FallingObject.js`) - Parent class for all falling objects
  - `Snowflake` - Rotates while falling
  - `Raindrop` - Creates splash effect on ground, has opacity
  - `Soot` - Smaller, drifts horizontally with random movement
- `Player` - Separate class for player character (not inherited from FallingObject)

### Core Game Loop (sketch.js)
- `preload()` - Loads all images into `images` object (global dictionary)
- `setup()` - Initializes canvas (800x600), creates player at bottom center
- `draw()` - Updates/renders all objects, spawns new objects every 10 frames, filters stopped objects
- `createObject()` - Factory function randomly creates one of three object types

### Key Patterns

#### Object Creation
Always create objects through `createObject()` factory function, not directly:
```javascript
// DO: Use factory in draw loop
if (frameCount % 10 === 0) createObject();

// DON'T: Create instances directly in draw()
objects.push(new Snowflake(x, y, size, images["flake"]));
```

#### Inheritance Pattern
Subclasses override `update()` and `draw()` but always call `super.update()` when not stopped:
```javascript
update() {
  if (this.stopped) return; // Check stopped state first
  // Custom behavior here
  super.update(); // Then call parent
}
```

#### Global State Management
- `objects` array - All active falling objects
- `images` object - Preloaded image assets (keys: "flake", "raindrop", "soot", "player")
- `player` - Single player instance

## Development Workflow

### Running the Project
Open `index.html` in a browser. No build system required - uses vanilla p5.js from CDN.

### Adding New Falling Object Types
1. Create new class file in `classes/` extending `FallingObject`
2. Add script tag in `index.html` (order matters: after FallingObject.js, before sketch.js)
3. Preload image in `sketch.js` preload()
4. Add case to `createObject()` switch statement

### Script Loading Order (Critical)
HTML loads scripts in this exact order:
1. FallingObject.js (base class)
2. All subclasses (Soot, Snowflake, Raindrop)
3. Player.js
4. sketch.js (main game logic)

Never reorder these - subclasses depend on parent being loaded first.

## p5.js Specifics

### Image Handling
- `imageMode(CENTER)` is set globally in setup()
- All images drawn from center point, not top-left corner
- Use `tint()` for opacity effects (wrap in `push()`/`pop()`)

### Coordinate System
- Canvas: 800x600
- Objects spawn at `x: random(width)`, `y: random(-200, -20)` (off-screen top)
- Player positioned at `y: height - 50` (near bottom)

### Performance
- Objects auto-removed when `stopped = true` via `filter()` in draw loop
- New object spawned every 10 frames (`frameCount % 10 === 0`)

## Common Gotchas
- Forgetting `push()`/`pop()` when using `tint()` or `rotate()` affects all subsequent draws
- `globalGravity` parameter in `update()` defaults to 1.5 but can be customized per object
- Player has no collision detection implemented yet
- Score display uses Czech language strings
