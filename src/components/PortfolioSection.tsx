import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';
import { useProjectStore } from '../stores/ProjectStore';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const projects = useProjectStore((state) => state.projects);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const grid = gridRef.current;

    if (!section || !headline || !grid) return;

    // Animaciones más sutiles
    gsap.fromTo(
      headline,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 0.5,
        },
      }
    );

    gsap.fromTo(
      grid.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-28 xl:py-32 px-8 lg:px-12 xl:px-16 bg-background text-foreground"
    >
      <div className="container mx-auto max-w-6xl lg:max-w-7xl xl:max-w-[85rem]">
        <h2
          ref={headlineRef}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-headline font-bold text-foreground mb-10 lg:mb-12 xl:mb-16 text-center"
        >
          Proyectos
        </h2>
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-7 xl:gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
