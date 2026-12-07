import { useEffect, useState } from 'react';

export function useActiveSection(ids: readonly string[]): string {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      const handleScroll = () => {
        const offset = window.scrollY + 140;
        let current = '';
        for (const element of elements) {
          if (element.offsetTop <= offset) {
            current = `#${element.id}`;
          }
        }
        setActiveSection(current);
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0, 0.2, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return activeSection;
}
