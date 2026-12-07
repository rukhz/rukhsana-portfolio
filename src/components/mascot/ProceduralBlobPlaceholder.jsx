import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MASCOT_STATES } from "./mascotConfig";

/**
 * PLACEHOLDER 3D MODEL
 * Rendered while no Blender-exported GLB exists at `src/assets/models/blob-mascot.glb`.
 * Implements a pearl-white matte squishy blob matching the reference silhouette
 * and smoothly blends all 9 animation states (`idle`, `entrance`, `wave`, `jump`,
 * `peek`, `curious`, `celebrate`, `sit`, `goodbye`).
 */
function createBlobBodyGeometry() {
  const geo = new THREE.SphereGeometry(0.74, 48, 36);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i);

    // Taper slightly narrower toward the dome top, plumper toward the bottom
    const normalizedY = (v.y + 0.74) / 1.48; // 0 bottom .. 1 top
    const widthProfile =
      1.08 - Math.pow(normalizedY, 1.55) * 0.24 + Math.sin(normalizedY * Math.PI) * 0.06;

    v.x *= widthProfile;
    v.z *= widthProfile * 0.94;

    // Softly flatten and sculpt cute scalloped bottom lobes matching the reference
    if (v.y < -0.18) {
      const bottomFactor = Math.min(1, (-0.18 - v.y) / 0.56);
      const angle = Math.atan2(v.z, v.x);
      const lobes = Math.cos(angle * 5) * 0.055 * bottomFactor;
      v.y = THREE.MathUtils.lerp(v.y, -0.56 + lobes, bottomFactor * 0.52);
      v.x *= 1 + lobes * 0.35;
      v.z *= 1 + lobes * 0.35;
    }

    // Subtle organic roundness
    v.y *= 0.96;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

export default function ProceduralBlobPlaceholder({
  animState = MASCOT_STATES.IDLE,
  stateKey = 0,
  lookTarget = 0,
  reducedMotion = false,
}) {
  const rootRef = useRef(null);
  const bodyGroupRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const mouthRef = useRef(null);
  const leftCheekMatRef = useRef(null);
  const rightCheekMatRef = useRef(null);
  const shadowRef = useRef(null);
  const shadowMatRef = useRef(null);

  const stateTimerRef = useRef(0);
  const blinkTimerRef = useRef(2.4);

  const bodyGeometry = useMemo(() => createBlobBodyGeometry(), []);

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
    };
  }, [bodyGeometry]);

  useEffect(() => {
    stateTimerRef.current = 0;
  }, [animState, stateKey]);

  const cheekNeutral = useMemo(() => new THREE.Color("#d4d4d8"), []);
  const cheekCelebrate = useMemo(() => new THREE.Color("#fb923c"), []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    stateTimerRef.current += dt;
    const st = stateTimerRef.current;

    const root = rootRef.current;
    const body = bodyGroupRef.current;
    const leftArm = leftArmRef.current;
    const rightArm = rightArmRef.current;
    const leftEye = leftEyeRef.current;
    const rightEye = rightEyeRef.current;
    const mouth = mouthRef.current;

    if (!root || !body || !leftArm || !rightArm || !leftEye || !rightEye) return;

    // Default target pose (idle breathing)
    let targetPosY = reducedMotion ? 0 : Math.sin(t * 2.1) * 0.035;
    let targetPosX = 0;
    let targetScaleY = reducedMotion ? 1 : 1 + Math.sin(t * 2.1) * 0.025;
    let targetRotZ = 0;
    let targetRotY = lookTarget * 0.32;
    let targetRotX = 0;

    let leftArmRotZ = 0.25 + Math.sin(t * 2.1) * 0.04;
    let rightArmRotZ = -0.25 - Math.sin(t * 2.1) * 0.04;
    let rightArmRotX = 0;
    let cheekAccent = 0;
    let mouthScaleY = 1;

    if (!reducedMotion) {
      switch (animState) {
        case MASCOT_STATES.ENTRANCE: {
          const p = Math.min(1, st / 0.95);
          if (p < 0.35) {
            const sub = p / 0.35;
            targetPosY = Math.sin(sub * Math.PI) * 0.42;
            targetScaleY = sub < 0.2 ? 0.84 : 1.12 - sub * 0.14;
          } else if (p < 0.7) {
            const sub = (p - 0.35) / 0.35;
            targetPosY = Math.sin(sub * Math.PI) * 0.18;
            targetScaleY = 0.92 + Math.sin(sub * Math.PI) * 0.12;
          } else {
            const sub = (p - 0.7) / 0.3;
            targetScaleY = 0.95 + sub * 0.05;
          }
          rightArmRotZ = -0.55 - Math.sin(st * 10) * 0.18;
          leftArmRotZ = 0.55;
          break;
        }

        case MASCOT_STATES.WAVE: {
          targetPosY = Math.sin(t * 2.8) * 0.045;
          targetRotZ = 0.08;
          rightArmRotZ = -2.15 + Math.sin(st * 9.5) * 0.38;
          rightArmRotX = 0.25;
          leftArmRotZ = 0.32;
          mouthScaleY = 1.25;
          break;
        }

        case MASCOT_STATES.JUMP: {
          const p = Math.min(1, st / 0.75);
          if (p < 0.18) {
            // Squash anticipation
            targetScaleY = 0.8;
            targetPosY = -0.06;
          } else if (p < 0.82) {
            // Arc & stretch
            const arc = (p - 0.18) / 0.64;
            targetPosY = Math.sin(arc * Math.PI) * 0.44;
            targetScaleY = 1.14 - Math.abs(arc - 0.5) * 0.14;
            leftArmRotZ = 0.7;
            rightArmRotZ = -0.7;
          } else {
            // Soft landing squash
            const land = (p - 0.82) / 0.18;
            targetScaleY = 0.84 + land * 0.16;
            targetPosY = -0.04 * (1 - land);
          }
          break;
        }

        case MASCOT_STATES.PEEK: {
          targetPosX = 0.18 + Math.sin(t * 1.8) * 0.03;
          targetRotZ = 0.22;
          targetRotY = -0.35 + lookTarget * 0.2;
          targetScaleY = 0.96;
          leftArmRotZ = 0.68;
          rightArmRotZ = -0.15;
          break;
        }

        case MASCOT_STATES.CURIOUS: {
          targetRotZ = -0.18 + Math.sin(t * 1.4) * 0.05;
          targetRotY = lookTarget * 0.45 + Math.sin(t * 1.2) * 0.12;
          targetRotX = -0.06;
          targetScaleY = 1.03;
          leftArmRotZ = 0.4;
          rightArmRotZ = -0.4;
          break;
        }

        case MASCOT_STATES.CELEBRATE: {
          // Two excited jumps with subtle warm orange accent
          const cycle = Math.min(1, st / 0.95);
          const doubleHop = Math.abs(Math.sin(cycle * Math.PI * 2));
          targetPosY = doubleHop * 0.36;
          targetScaleY = 0.9 + doubleHop * 0.22;
          targetRotZ = Math.sin(cycle * Math.PI * 4) * 0.1;
          leftArmRotZ = 1.55 + Math.sin(st * 14) * 0.25;
          rightArmRotZ = -1.55 - Math.sin(st * 14) * 0.25;
          cheekAccent = 1;
          mouthScaleY = 1.35;
          break;
        }

        case MASCOT_STATES.SIT: {
          targetPosY = -0.11 + Math.sin(t * 1.6) * 0.015;
          targetScaleY = 0.88 + Math.sin(t * 1.6) * 0.015;
          targetRotX = 0.06;
          leftArmRotZ = 0.14;
          rightArmRotZ = -0.14;
          break;
        }

        case MASCOT_STATES.GOODBYE: {
          targetPosY = -0.08 + Math.sin(t * 2.2) * 0.025;
          targetScaleY = 0.92;
          targetRotZ = 0.08;
          rightArmRotZ = -2.2 + Math.sin(st * 8.5) * 0.36;
          rightArmRotX = 0.25;
          leftArmRotZ = 0.2;
          mouthScaleY = 1.3;
          break;
        }

        default:
          break;
      }
    }

    const smooth = 1 - Math.exp(-10 * dt);
    const fastSmooth = 1 - Math.exp(-14 * dt);

    body.position.y = THREE.MathUtils.lerp(body.position.y, targetPosY, smooth);
    body.position.x = THREE.MathUtils.lerp(body.position.x, targetPosX, smooth);

    // Squash & stretch volume preservation
    const curSy = THREE.MathUtils.lerp(body.scale.y, targetScaleY, fastSmooth);
    const invSqrt = 1 / Math.sqrt(Math.max(0.65, curSy));
    body.scale.set(invSqrt, curSy, invSqrt);

    body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, targetRotZ, smooth);
    body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, targetRotY, smooth);
    body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, targetRotX, smooth);

    leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, leftArmRotZ, fastSmooth);
    rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, rightArmRotZ, fastSmooth);
    rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, rightArmRotX, fastSmooth);

    if (mouth) {
      mouth.scale.y = THREE.MathUtils.lerp(mouth.scale.y, mouthScaleY, smooth);
    }

    // Cheek tint transition (neutral monochrome -> optional warm orange on celebrate)
    if (leftCheekMatRef.current && rightCheekMatRef.current) {
      leftCheekMatRef.current.color.lerp(
        cheekAccent > 0.5 ? cheekCelebrate : cheekNeutral,
        smooth
      );
      rightCheekMatRef.current.color.copy(leftCheekMatRef.current.color);
      leftCheekMatRef.current.opacity = THREE.MathUtils.lerp(
        leftCheekMatRef.current.opacity,
        cheekAccent > 0.5 ? 0.85 : 0.35,
        smooth
      );
      rightCheekMatRef.current.opacity = leftCheekMatRef.current.opacity;
    }

    // Natural eye blinking
    blinkTimerRef.current -= dt;
    let eyeScaleY = 1;
    if (!reducedMotion && blinkTimerRef.current <= 0) {
      const blinkProgress = -blinkTimerRef.current / 0.16;
      if (blinkProgress < 1) {
        eyeScaleY = Math.max(0.08, Math.abs(Math.cos(blinkProgress * Math.PI)));
      } else {
        blinkTimerRef.current = 3.2 + ((t * 1.7) % 2.2);
      }
    }
    leftEye.scale.y = eyeScaleY;
    rightEye.scale.y = eyeScaleY;

    // Grounding shadow responds to jump height
    if (shadowRef.current && shadowMatRef.current) {
      const lift = Math.max(0, body.position.y);
      const s = Math.max(0.55, 1 - lift * 0.75);
      shadowRef.current.scale.set(s, s, 1);
      shadowMatRef.current.opacity = Math.max(0.14, 0.42 - lift * 0.45);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.22, 0]}>
      {/* Grounding contact shadow */}
      <mesh
        ref={shadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.63, 0]}
      >
        <circleGeometry args={[0.72, 32]} />
        <meshBasicMaterial
          ref={shadowMatRef}
          color="#000000"
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      <group ref={bodyGroupRef}>
        {/* Pearl-white matte sculpted blob body */}
        <mesh geometry={bodyGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#f5f3ee"
            roughness={0.72}
            metalness={0.04}
          />
        </mesh>

        {/* Left & Right stubby flexible arms */}
        <group ref={leftArmRef} position={[-0.72, -0.08, 0.04]}>
          <mesh position={[-0.06, -0.08, 0]} rotation={[0, 0, 0.35]}>
            <capsuleGeometry args={[0.11, 0.16, 10, 16]} />
            <meshStandardMaterial color="#f2efe9" roughness={0.74} metalness={0.04} />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.72, -0.08, 0.04]}>
          <mesh position={[0.06, -0.08, 0]} rotation={[0, 0, -0.35]}>
            <capsuleGeometry args={[0.11, 0.16, 10, 16]} />
            <meshStandardMaterial color="#f2efe9" roughness={0.74} metalness={0.04} />
          </mesh>
        </group>

        {/* Tiny soft feet bumps */}
        <mesh position={[-0.28, -0.53, 0.14]} scale={[1.1, 0.72, 1.25]}>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshStandardMaterial color="#ece9e2" roughness={0.78} metalness={0.03} />
        </mesh>
        <mesh position={[0.28, -0.53, 0.14]} scale={[1.1, 0.72, 1.25]}>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshStandardMaterial color="#ece9e2" roughness={0.78} metalness={0.03} />
        </mesh>

        {/* Expressive glossy dark eyes with subtle white catchlights */}
        <group ref={leftEyeRef} position={[-0.24, 0.06, 0.665]}>
          <mesh scale={[1, 1.08, 0.78]}>
            <sphereGeometry args={[0.094, 20, 16]} />
            <meshStandardMaterial color="#18181b" roughness={0.14} metalness={0.1} />
          </mesh>
          <mesh position={[-0.025, 0.03, 0.068]}>
            <sphereGeometry args={[0.024, 12, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        <group ref={rightEyeRef} position={[0.24, 0.06, 0.665]}>
          <mesh scale={[1, 1.08, 0.78]}>
            <sphereGeometry args={[0.094, 20, 16]} />
            <meshStandardMaterial color="#18181b" roughness={0.14} metalness={0.1} />
          </mesh>
          <mesh position={[-0.025, 0.03, 0.068]}>
            <sphereGeometry args={[0.024, 12, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Small curved smile mouth */}
        <mesh
          ref={mouthRef}
          position={[0, -0.04, 0.748]}
          rotation={[0, 0, Math.PI]}
        >
          <torusGeometry args={[0.065, 0.019, 14, 28, Math.PI]} />
          <meshStandardMaterial color="#18181b" roughness={0.32} />
        </mesh>

        {/* Subtle cheeks (monochrome normally, subtle orange accent on celebrate) */}
        <mesh position={[-0.37, -0.065, 0.642]} scale={[1.35, 0.75, 0.55]}>
          <sphereGeometry args={[0.056, 14, 10]} />
          <meshBasicMaterial
            ref={leftCheekMatRef}
            color="#d4d4d8"
            transparent
            opacity={0.42}
          />
        </mesh>
        <mesh position={[0.37, -0.065, 0.642]} scale={[1.35, 0.75, 0.55]}>
          <sphereGeometry args={[0.056, 14, 10]} />
          <meshBasicMaterial
            ref={rightCheekMatRef}
            color="#d4d4d8"
            transparent
            opacity={0.42}
          />
        </mesh>
      </group>
    </group>
  );
}
