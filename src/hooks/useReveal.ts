import { useEffect, useRef, useState } from "react";

/**
 * Observa um elemento e sinaliza quando ele entra na viewport, permitindo
 * animações de entrada acionadas por scroll. Funciona bem com CSS Modules,
 * pois expõe um estado ao invés de manipular `classList` com nomes fixos.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
