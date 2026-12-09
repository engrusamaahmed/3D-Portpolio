import { lazy, Suspense, useEffect, useRef, useState } from "react";

// three.js, @react-three/fiber and drei are large, so every canvas loads in a
// separate chunk. The page's text and images appear without waiting for it.
const Earth = lazy(() => import("./Earth"));
const Ball = lazy(() => import("./Ball"));
const Computers = lazy(() => import("./Computers"));
const Stars = lazy(() => import("./Stars"));

// Mounts its children only once the box comes near the viewport, so canvases
// further down the page don't download models or start WebGL at page load.
const WhenNearView = ({ className = "w-full h-full", children }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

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

const BallCanvas = (props) => (
  <WhenNearView>
    <Ball {...props} />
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

export { EarthCanvas, BallCanvas, ComputersCanvas, StarsCanvas };
