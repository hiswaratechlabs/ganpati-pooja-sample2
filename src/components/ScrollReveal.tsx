import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Elements .sr-item and .hero-img are not present in this scope.
    }, ref);
    return () => ctx.revert();
  }, []);

  return <div ref={ref} className="sr-wrapper" />;
}
