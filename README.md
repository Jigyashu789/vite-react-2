# 3D Rotating Cylinder (React Three Fiber)

A small 3D scene built with React, Vite and React Three Fiber: a lit, shaded cylinder that rotates continuously, with orbit controls to rotate, pan and zoom the camera.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 and drag to orbit, scroll to zoom.

## Stack

React 18 · Vite · three.js · @react-three/fiber · @react-three/drei (`OrbitControls`)

## Lessons learned

Bugs fixed while building this:

- **Geometry name typo**: `<cyclinderGeometry />` silently renders nothing. The intrinsic element is `<cylinderGeometry />`.
- **Hex colors need `#`**: `args={['F0F0F0']}` is ignored. Use `args={['#F0F0F0']}`.
- **Light intensity**: an intensity of 10 blows out the scene. Start around 1 and tune from there.
