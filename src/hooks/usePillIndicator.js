import { useEffect, useLayoutEffect, useRef } from "react";

export function usePillIndicator(activeKey, deps = []) {
  const indicatorRef = useRef(null);
  const itemRefs = useRef({});

  const registerItem = (key) => (el) => {
    if (el) itemRefs.current[key] = el;
    else delete itemRefs.current[key];
  };

  const moveIndicator = () => {
    const indicator = indicatorRef.current;
    const active = itemRefs.current[activeKey];
    if (!indicator || !active) return;

    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.height = `${active.offsetHeight}px`;
    indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(moveIndicator, [activeKey, ...deps]);

  useEffect(() => {
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, ...deps]);

  return { indicatorRef, registerItem };
}
