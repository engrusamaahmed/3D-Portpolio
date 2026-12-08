import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

// OrbitControls sets touch-action: none on the canvas, which swallows every
// swipe on phones. pan-y hands vertical swipes back to the page (so it
// scrolls) while horizontal drags still rotate the model.
// Render it after <OrbitControls /> so it runs once the controls exist.
const AllowPageScroll = () => {
  // The controls listen on the element R3F connects events to (the canvas's
  // wrapper), so that is where touch-action has to change.
  const domElement = useThree((state) => state.events.connected || state.gl.domElement);
  const controls = useThree((state) => state.controls);

  useEffect(() => {
    domElement.style.touchAction = "pan-y";
  }, [domElement, controls]);

  return null;
};

export default AllowPageScroll;
