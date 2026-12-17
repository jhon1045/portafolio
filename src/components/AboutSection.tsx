import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SkillsCarousel from './SkillsCarousel';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const paragraph = paragraphRef.current;
    const skillsGrid = skillsRef.current;
    const photo = photoRef.current;

    if (!section || !headline || !paragraph || !skillsGrid) return;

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

    if (photo) {
      gsap.fromTo(
        photo,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );
    }

    gsap.fromTo(
      paragraph,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 45%',
          scrub: 0.5,
        },
      }
    );

    gsap.fromTo(
      skillsGrid.children,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.03,
        scrollTrigger: {
          trigger: skillsGrid,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-28 xl:py-32 px-8 lg:px-12 xl:px-16 bg-tertiary text-tertiary-foreground"
    >
      <div className="container mx-auto max-w-4xl lg:max-w-5xl xl:max-w-6xl">
        <h2
          ref={headlineRef}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-headline font-bold text-tertiary-foreground mb-6 lg:mb-8 xl:mb-10 text-center"
        >
          Sobre Mí
        </h2>

        {/* Profile Section with Photo */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-16 mb-8 lg:mb-10 xl:mb-12">
          {/* Professional Photo */}
          <div ref={photoRef} className="flex-shrink-0">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72 rounded-2xl overflow-hidden border-4 border-background shadow-xl">
                <img
                  src="/img/perfil.jpeg"
                  alt="Jhon Mauro Zapata - Perfil Profesional"
                  className="w-full h-full object-cover object-[center_30%] transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>  
            </div>
          </div>

          {/* About Text */}
          <div className="flex-1 text-center lg:text-left">
            <p
              ref={paragraphRef}
              className="text-sm md:text-base lg:text-lg xl:text-xl text-tertiary-foreground leading-relaxed mb-4 lg:mb-5"
            >
              Soy un desarrollador de software apasionado por crear soluciones digitales innovadoras que resuelven problemas reales. Con experiencia en desarrollo full-stack, me especializo en construir aplicaciones web modernas, escalables y centradas en el usuario.
            </p>
            <p className="text-sm md:text-base lg:text-lg xl:text-xl text-tertiary-foreground leading-relaxed mb-4 lg:mb-5">
              Mi enfoque combina las mejores prácticas de desarrollo con tecnologías de vanguardia, siempre buscando la excelencia en cada proyecto. Me motiva el aprendizaje continuo y la colaboración en equipos multidisciplinarios.
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                💼 1 año de soporte técnico
              </div>
              <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                💻 6 meses de desarrollo full stack
              </div>
              <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                🚀 10 proyectos publicados
              </div>
            </div>
          </div>
        </div>

        {/* Carrusel Infinito de Habilidades */}
        <SkillsCarousel />

        <h3 className="text-xl lg:text-2xl xl:text-3xl font-headline font-semibold text-tertiary-foreground mb-6 lg:mb-8 text-center mt-8 lg:mt-10 xl:mt-12">
          Tecnologías Principales
        </h3>
        <div ref={skillsRef} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 lg:gap-4 max-w-5xl mx-auto">
          {['HTML5', 'JavaScript', 'PHP', 'React', 'Python', 'MongoDB', 'Tailwind CSS', 'SQL', 'jQuery', 'Bootstrap', 'n8n', 'Shopify'].map((skill, index) => (
            <div
              key={index}
              className="px-4 py-2 lg:px-6 lg:py-3 xl:px-7 xl:py-3 bg-background text-foreground rounded-full text-center text-xs lg:text-sm xl:text-base font-medium transition-all duration-200 ease-in-out hover:bg-primary hover:text-primary-foreground hover:scale-105 cursor-default"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
