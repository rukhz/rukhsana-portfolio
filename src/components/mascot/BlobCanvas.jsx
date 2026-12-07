import { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import BlobFallbackSVG from "./BlobFallbackSVG";
import BlobGLBModel from "./BlobGLBModel";
import { BLOB_GLB_URL, MASCOT_STATES } from "./mascotConfig";
import ProceduralBlobPlaceholder from "./ProceduralBlobPlaceholder";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function BlobCanvas({
  animState,
  stateKey,
  lookTarget,
  reducedMotion,
}) {
  const [isPageVisible, setIsPageVisible] = useState(
    typeof document !== "undefined" ? !document.hidden : true
  );

  useEffect(() => {
    const handleVisibility = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const fallback = (
    <BlobFallbackSVG celebrate={animState === MASCOT_STATES.CELEBRATE} />
  );

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isPageVisible ? "always" : "never"}
        camera={{ position: [0, 0.32, 4.35], fov: 38 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.75} />
        <hemisphereLight args={["#ffffff", "#3f3f46", 0.55]} />
        <directionalLight position={[2.4, 3.2, 3.4]} intensity={1.35} color="#fffcf7" />
        <directionalLight position={[-2.6, 1.4, -1.5]} intensity={0.5} color="#e4e4e7" />

        <Suspense fallback={null}>
          {BLOB_GLB_URL ? (
            <BlobGLBModel
              modelUrl={BLOB_GLB_URL}
              animState={animState}
              lookTarget={lookTarget}
            />
          ) : (
            <ProceduralBlobPlaceholder
              animState={animState}
              stateKey={stateKey}
              lookTarget={lookTarget}
              reducedMotion={reducedMotion}
            />
          )}
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
