# Blob Mascot 3D Model (`blob-mascot.glb`)

Place your Blender-exported GLB character model in this folder as:

`src/assets/models/blob-mascot.glb`

## Expected Animation Clips

Export the following NLA / action clip names from Blender so `BlobGLBModel.jsx` can blend between them automatically:

- `idle` — gentle breathing and blinking
- `entrance` — bounce into the viewport
- `wave` — raise one hand and wave
- `jump` — squash, jump in an arc, stretch, and land
- `peek` — hide and peek around a UI element
- `curious` — tilt body and look around
- `celebrate` — perform two excited jumps
- `sit` — settle into a sitting pose
- `goodbye` — wave with a happy expression

> **Note:** Until `src/assets/models/blob-mascot.glb` is present, the portfolio renders `ProceduralBlobPlaceholder.jsx` (a procedural Three.js placeholder matching the pearl-white blob reference and animation states) without causing 404 network errors.
