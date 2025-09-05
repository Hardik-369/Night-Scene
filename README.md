# Night City Scene

A realistic animated night city scene with moving cars, walking people, street lights, and atmospheric effects.

## Features

- Animated night sky with moon, stars, and clouds
- City skyline with illuminated buildings
- Street with moving cars in multiple lanes
- Pedestrians walking from both directions
- Street lighting with interactive bulbs
- Atmospheric effects like fog and light rays
- Interactive elements (click on cars, people, street lights, and moon)
- Responsive design that works on different screen sizes

## Scene Elements

### Sky and Atmosphere
- Moon with realistic glow and craters
- Twinkling stars with random positioning
- Drifting clouds
- Flying birds in the sky
- Fog layers for atmospheric depth

### City Skyline
- Multiple buildings with varying heights
- Animated building lights that flicker
- Detailed architectural features

### Street Level
- Realistic street surface with lane markings and crosswalks
- Cars traveling in both directions on multiple lanes
- Street lights with different colored bulbs
- Pedestrians walking with natural gait animation

### Interactive Features
- Click on the moon to enhance its glow
- Click on street light bulbs to toggle them on/off
- Click on cars to make them honk
- Click on people to make them wave
- Keyboard controls:
  - 'D' key: Toggle day/night mode
  - 'S' key: Toggle sound (visual effect only)
  - Spacebar: Reset the scene
- Ctrl+Click anywhere to create ripple effects

## Technical Implementation

### Technologies Used
- HTML5 for structure
- CSS3 for styling and animations
- JavaScript for interactivity and dynamic effects
- GSAP for advanced animations
- AOS (Animate On Scroll) for entrance animations

### Animations
- Cars move smoothly across the screen in both directions
- People walk with coordinated arm and leg movements
- Street lights flicker occasionally for realism
- Building lights randomly flicker
- Birds fly across the sky
- Clouds drift naturally across the scene

### Responsive Design
- Adapts to different screen sizes
- Adjusts element positioning for mobile devices
- Maintains visual quality on all devices

## How to Run

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Alternatively, you can run a local server:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

## Customization

### Changing Colors
- Modify the CSS variables in `:root` to change the color scheme
- Adjust individual element colors in the CSS

### Adding Elements
- Add more buildings by duplicating the building HTML structure and adding new CSS classes
- Add more cars or people by following the existing patterns
- Create new animations by adding CSS keyframes

### Modifying Animations
- Adjust animation speeds by changing the duration values
- Modify movement paths by editing the keyframe transforms
- Change easing functions for different motion feels

## Browser Support

This scene works in all modern browsers that support:
- CSS3 animations and transitions
- JavaScript ES6 features
- HTML5 Canvas (for some effects)

## Performance Notes

- The scene uses hardware-accelerated CSS animations for smooth performance
- Particle effects are optimized to minimize CPU usage
- Animation frames are synchronized with the browser's refresh rate

## License

This project is open source and available under the MIT License.

## Author

Created with attention to realistic visual design and smooth animations.