import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import AllowPageScroll from "./AllowPageScroll";
import useMediaQuery from "../../hooks/useMediaQuery";

// Compressed with gltf-transform (meshopt geometry, 1024px WebP textures):
// about 1.4 MB, down from 15.7 MB for the original scene.gltf.
const MODEL_URL = "/desktop_pc/scene.glb";

// Calls onReady once the loaded model has been drawn, so the hero can fade
// out its poster image without a blank frame in between.
const ReadySignal = ({ onReady }) => {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!onReady) return;
    invalidate();
    let second;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => onReady());
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [onReady, invalidate]);

  return null;
};

const Computers = ({ isMobile }) => {
  const computer = useGLTF(MODEL_URL);

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -1.75, -1.3] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = ({ onReady }) => {
  const isMobile = useMediaQuery("(max-width: 500px)");

  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
    >
      {/* No spinner: the hero shows a poster image of this scene until it is ready. */}
      <Suspense fallback={null}>
        <OrbitControls
          makeDefault
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <AllowPageScroll />
        <Computers isMobile={isMobile} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
};

useGLTF.preload(MODEL_URL);

export default ComputersCanvas;
