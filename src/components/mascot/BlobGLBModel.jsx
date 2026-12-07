import { useEffect, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { MASCOT_STATES } from "./mascotConfig";

/**
 * Loads a Blender-exported GLB/glTF model via Drei and cross-fades
 * between animation clips (`idle`, `entrance`, `wave`, `jump`, `peek`,
 * `curious`, `celebrate`, `sit`, `goodbye`).
 */
export default function BlobGLBModel({
  modelUrl,
  animState = MASCOT_STATES.IDLE,
  lookTarget = 0,
}) {
  const groupRef = useRef(null);
  const previousActionRef = useRef(null);
  const { scene, animations } = useGLTF(modelUrl);
  const { actions } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (!actions) return;

    const nextAction = actions[animState] || actions[MASCOT_STATES.IDLE];
    if (!nextAction) return;

    const prevAction = previousActionRef.current;
    if (prevAction && prevAction !== nextAction) {
      prevAction.fadeOut(0.28);
    }

    nextAction.reset().fadeIn(0.28).play();
    previousActionRef.current = nextAction;

    return () => {
      nextAction.fadeOut(0.2);
    };
  }, [actions, animState]);

  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = lookTarget * 0.35;
  }, [lookTarget]);

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}
