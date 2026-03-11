# AutoVision AI
### Interactive Car Customization Experience with Generative AI

**Author:** Utkarsh Kumar  
**Assignment:** Metadome Game Development with Generative AI  
**Theme:** Automotive  
**Date:** March 2026

---

## Overview

AutoVision AI is an interactive 3D car customization experience that allows users to configure a vehicle in real time while receiving intelligent styling suggestions powered by a generative AI-inspired system.

The application simulates a virtual automotive showroom, where users can experiment with different design combinations such as paint colors, wheel styles, lighting environments, and aesthetic accents.

In addition to manual customization, the system includes an AI Stylist module that generates recommended car configurations based on themes or natural language prompts.

The project demonstrates how interactive 3D environments and AI-driven personalization can enhance user engagement in automotive visualization platforms.

---

## Key Features

### Real-Time Car Customization

Users can modify multiple aspects of the car instantly:

- 18 body color presets
- Custom HEX color picker
- 6 wheel styles
- 7 neon underglow accent colors
- Adjustable window tint (0-90%)
- 4 dynamic lighting environments

All changes are rendered in real time, providing immediate visual feedback.

### Interactive Camera System

Users can explore the vehicle from multiple perspectives:

- Orbit rotation
- Zoom controls
- Pan navigation
- 5 preset cinematic camera angles (Front, Side, Rear, Top, Low)

This creates a virtual showroom viewing experience.

### AI Stylist (Generative AI Component)

The AI Stylist provides automated car design suggestions.

Users can:
- Select predefined design themes
- Enter natural language prompts
- Generate multiple configuration suggestions

Example prompts:
- "midnight luxury racer"
- "futuristic neon car"
- "classic sports coupe"

The AI system analyzes the prompt and generates styling recommendations. Each recommendation includes:
- Car color
- Wheel type
- Accent lighting
- Window tint level

Users can apply suggestions instantly.

---

## Generative AI Design

The AI module is implemented as a rule-based generative system written in JavaScript.

### Prompt Processing

User prompts are processed through a simple pipeline:

1. Prompt text is tokenized into keywords
2. Keywords are matched against a theme dictionary
3. A theme score is calculated
4. Configuration suggestions are generated from a curated dataset

### Supported Themes

The AI system supports six styling themes:
- Sporty
- Luxury
- Off-Road
- Classic
- Stealth
- Neon / Cyberpunk

### Configuration Database

The system contains 30 curated car configurations, distributed across themes. Each configuration defines:
- Paint color
- Wheel style
- Accent lighting
- Window tint
- Lighting preset

### Prompt Blending

To improve personalization, the system dynamically incorporates words from the user prompt into configuration names.

Example:
- Prompt: "midnight luxury racer"
- Generated suggestion: "Midnight Luxury Racer Edition"

This creates a more personalized experience.

---

## Graphics & Rendering

The project uses Three.js WebGL rendering to create a high-quality 3D environment.

### Rendering Features

- Physically based materials
- Metallic paint reflections
- Real-time lighting
- ACES tone mapping
- Shadow rendering
- Environment reflections using PMREM

These features simulate a modern automotive showroom environment.

### Procedural Car Model

The car model is generated procedurally using Three.js geometry primitives rather than imported 3D assets.

**Car Body Generation**

The vehicle body is created using ExtrudeGeometry. The base shape is defined using a 2D side profile spline, which is then extruded into a 3D mesh.

**Vertex Deformation**

Custom vertex transformations are applied to simulate realistic car body features:
- Cabin tapering (tumblehome)
- Fender flares
- Side curvature
- Wheel arch shaping

**Wheel Construction**

Wheels are composed of:
- TorusGeometry (tyres)
- CylinderGeometry (rims)
- Custom spokes for styling variations

**Additional Components**

Additional car elements are created using primitive geometries:
- Headlights
- Taillights
- Grille
- Mirrors
- Exhaust pipes
- Neon underglow strip

This approach ensures the project remains lightweight and self-contained.

---

## Controls

### Mouse Controls

| Action | Function |
|--------|----------|
| Left Drag | Rotate camera |
| Scroll | Zoom |
| Right Drag | Pan |

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 1-6 | Apply AI styling themes |
| R | Random configuration |
| ESC | Reset car configuration |
| F | Toggle fullscreen |

---

## Project Structure

```
CAR GAME/
│
├── index.html
│   Main entry point and Three.js CDN loading
│
├── style.css
│   User interface styling
│
├── app.js
│   3D scene setup
│   Car generation
│   UI logic
│   AI stylist system
│
└── README.md
    Project documentation
```

---

## Technologies Used

- Three.js (r145)
- WebGL Renderer
- OrbitControls
- HTML5
- CSS3
- Vanilla JavaScript

No frameworks or external libraries were used to keep the project lightweight and transparent.

---

## How to Run

1. Download or clone the project folder
2. Open the `CAR GAME/` folder
3. Open `index.html` in your browser (Chrome/Edge/Firefox)

The experience will launch in your browser. No installation or build process is required.

**Note:** Internet connection is required to load the Three.js CDN.

---

## How to Use

1. On the **left panel**:
   - Click any color swatch to change the car's paint color
   - Use the custom color picker for any hex color
   - Select a wheel style from the list
   - Pick a neon accent color for the underglow
   - Drag the tint slider to change window darkness
   - Switch between 4 lighting presets
   - Click camera presets to view from different angles

2. On the **right panel**:
   - Click a theme button (Sporty, Luxury, Off-Road etc) to get AI suggestions
   - Or type something in the text box like "dark racing car" and click Generate
   - Click any suggestion card to apply that config to the car

3. Use mouse to drag/rotate/zoom the camera freely

---

## Future Improvements

Possible enhancements for future versions include:
- Integration with real Generative AI APIs
- Realistic GLTF car models
- Interior customization
- Material editor for car surfaces
- AR / VR support
- AI-powered personalized car design recommendations

---

## Conclusion

AutoVision AI demonstrates how interactive 3D technology and generative AI concepts can be combined to create immersive automotive experiences.

Such systems can be applied in:
- Automotive retail showrooms
- Online vehicle configurators
- Virtual product visualization platforms
- Metaverse commerce environments

---

**Author:** Utkarsh Kumar  
AI Developer | Interactive Systems Enthusiast
