# AutoVision AI
### Interactive Car Customization Experience with Generative AI

**Author:** Utkarsh Kumar  
**Assignment:** Metadome Game Development with Generative AI  
**Theme:** Automotive  
**Date:** March 2026

---

## Overview

AutoVision AI is an interactive 3D car customization experience built with Three.js and vanilla JavaScript. It simulates a virtual automotive showroom where users can modify a car in real time and receive AI-generated styling suggestions based on themes or natural language prompts.

---

## 1. Features Implemented

### Real-Time Car Customization
- **18 body color presets** with instant paint application
- **Custom HEX color picker** for any color
- **6 wheel styles** — Sport 5-Spoke, Forged Mesh, Gold Luxury, Matte Black, Carbon Fiber, Chrome Mirror
- **7 neon underglow accent colors** applied to underside strip and point lights
- **Window tint slider** (0–90%) with real-time glass opacity change
- **4 garage lighting environments** — Cool Showroom, Warm Luxury, Cyberpunk Neon, Dark Stealth

### Interactive Camera System
- Free orbit rotation, zoom, and pan via mouse
- **5 preset camera angles** — Front, Side, Rear, Top, Low — with smooth animated transitions

### 3D Car Model (Procedural)
- Car body built using **ExtrudeGeometry** from a 2D side profile spline
- **Vertex deformation** applied for realistic automotive shaping: cabin tapering (tumblehome), fender flares, side curvature, wheel arch cutouts
- Detailed geometry for headlights, DRL strips, LED tail bar, chrome grille, side mirrors, exhaust pipes, neon underglow strip
- Wheels with **TorusGeometry** tyres, **CylinderGeometry** rims, brake discs, and configurable spokes

### Showroom Environment
- Reflective floor with grid overlay
- Garage walls and ceiling neon strip lights that change color per lighting preset
- PMREM environment map for metallic surface reflections
- Physically based rendering with ACES tonemapping and PCF soft shadows

### Additional Features
- **Randomize** button — picks a full random configuration instantly
- **Reset** button — restores defaults
- **Keyboard shortcuts** — 1–6 for AI themes, R to randomize, Esc to reset, F for fullscreen
- Bottom stats bar showing current color, wheels, accent, tint, and scene
- Toast notifications for every user action

---

## 2. Generative AI Component

The AI Stylist is a **rule-based generative system** implemented in pure JavaScript — no external API required.

### How It Works

**Theme-based suggestions:**  
Users click one of 6 theme buttons (Sporty, Luxury, Off-Road, Classic, Stealth, Neon). The system retrieves matching configurations from a curated database and displays 5 suggestion cards.

**Free-text prompt:**  
Users type a natural language prompt such as `"midnight luxury racer"`. The system processes it as follows:

1. Prompt text is split into individual keywords
2. Keywords are matched against a theme dictionary (40+ mapped words across 6 themes)
3. The highest-scoring theme is selected
4. 3–5 configurations are randomly picked from that theme's dataset
5. If no keywords match, a random theme is selected — the AI always returns results

**Prompt Blending:**  
Words from the user's prompt are dynamically injected into the generated suggestion names to make results feel personalized.

- Input: `"midnight luxury racer"`
- Output suggestion name: `"Midnight Black Diamond"` or `"Midnight Pearl Edition"`

### Configuration Database

The system contains **30 curated configurations** (5 per theme). Each configuration specifies:

| Property | Example |
|----------|---------|
| Body color | Onyx Black |
| Wheel style | Gold Luxury |
| Accent color | Gold underglow |
| Window tint | 70% |
| Lighting preset | Warm Luxury |

Each suggestion card includes the configuration name, a description, full spec summary, and a one-click **Apply** button that instantly applies all settings to the 3D car.

---

## 3. Instructions for Interacting with the Project

### How to Run

1. Open the `CAR GAME/` folder
2. Double-click `index.html` — opens directly in Chrome / Edge / Firefox
3. No installation, build step, or API keys required
4. Internet connection needed only to load Three.js from CDN on first load

### Using the App

**Left Panel — Manual Customization:**
1. Click any **color swatch** to repaint the car (or use the custom color picker)
2. Click a **wheel style** to swap the rims and spokes
3. Click a **neon accent** to change the underglow color
4. Drag the **tint slider** to darken or lighten the windows
5. Click a **lighting preset** to change the full garage atmosphere
6. Click a **camera preset** to jump to a new viewpoint (Front, Side, Rear, Top, Low)

**Right Panel — AI Stylist:**
1. Click any **theme chip** (Sporty / Luxury / Off-Road / Classic / Stealth / Neon) to generate 5 AI suggestions for that style
2. Or type a **free-text prompt** (e.g. `"dark ghost car"`, `"luxury gold racer"`) and click **Generate**
3. Click any **suggestion card** to instantly apply the full configuration to the car

**Camera Controls (3D Viewport):**

| Action | Control |
|--------|---------|
| Rotate | Left mouse drag |
| Zoom | Scroll wheel |
| Pan | Right mouse drag |

**Keyboard Shortcuts:**

| Key | Action |
|-----|--------|
| `1` – `6` | Trigger AI themes (Sporty → Neon) |
| `R` | Randomize full configuration |
| `Esc` | Reset to defaults |
| `F` | Toggle fullscreen |

---

## Project Structure

```
CAR GAME/
├── index.html    — App shell, three-panel layout, CDN script tags
├── style.css     — Dark automotive UI styling and animations
├── app.js        — 3D scene, car builder, customization logic, AI system
└── README.md     — This file
```

## Technologies Used

- Three.js r145 (via jsDelivr CDN)
- OrbitControls
- WebGL Renderer — ACES tonemapping, PCFSoftShadowMap, sRGB output
- HTML5 / CSS3 / Vanilla JavaScript — no frameworks

---

**Author:** Utkarsh Kumar  
*AI Developer | Interactive Systems Enthusiast*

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
