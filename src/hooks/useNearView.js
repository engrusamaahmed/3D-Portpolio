import { useEffect, useRef, useState } from "react";

// True while `ref` is inside the viewport, plus `rootMargin`.
// Becomes false again after the element leaves, so callers can unmount heavy work.
const useNearView = (rootMargin = "300px 0px") => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, near];
};

export default useNearView;
