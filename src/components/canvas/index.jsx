import { lazy, Suspense } from "react";

import useNearView from "../../hooks/useNearView";

// three.js, @react-three/fiber and drei are large, so every canvas loads in a
// separate chunk. The page's text and images appear without waiting for it.
const Earth = lazy(() => import("./Earth"));
const Computers = lazy(() => import("./Computers"));
const Stars = lazy(() => import("./Stars"));

// Mounts its children only while the box is near the viewport. Scrolling away
// unmounts the canvas, which releases the WebGL context.
const WhenNearView = ({ className = "w-full h-full", rootMargin = "300px 0px", children }) => {
  const [ref, show] = useNearView(rootMargin);

  return (
    <div ref={ref} className={className}>
      {show && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

const EarthCanvas = (props) => (
  <WhenNearView>
    <Earth {...props} />
  </WhenNearView>
);

const StarsCanvas = (props) => (
  <WhenNearView className='absolute inset-0 z-[-1]'>
    <Stars {...props} />
  </WhenNearView>
);

// The hero is on screen at load, so it mounts straight away.
const ComputersCanvas = (props) => (
  <Suspense fallback={null}>
    <Computers {...props} />
  </Suspense>
);

export { EarthCanvas, ComputersCanvas, StarsCanvas };
