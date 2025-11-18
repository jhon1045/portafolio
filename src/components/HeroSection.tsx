import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

    timeline
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 }
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        '-=0.7'
      )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        '-=0.7'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        '-=0.7'
      );

    // Parallax effect on scroll (más sutil)
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const video = videoRef.current;
      const content = contentRef.current;

      if (video) {
        gsap.to(video, {
          y: scrolled * 0.3,
          duration: 0,
        });
      }

      if (content) {
        gsap.to(content, {
          y: scrolled * -0.2,
          opacity: 1 - scrolled / 600,
          duration: 0,
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background with Parallax */}
      <div className="absolute inset-0 z-0 will-change-transform">
        <video
          ref={videoRef}
          src="https://c.animaapp.com/mhtckkanN1g7iI/img/ai_1.mp4"
          poster="https://c.animaapp.com/mhtckkanN1g7iI/img/ai_1-poster.png"
          alt="abstract technology motion"
          className="w-full h-[120vh] object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral/60 to-neutral"></div>
      </div>

      {/* Content with Parallax */}
      <div ref={contentRef} className="relative z-10 container mx-auto px-8 lg:px-12 xl:px-16 2xl:px-24 text-center will-change-transform">
        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-headline font-bold text-white mb-4 lg:mb-6 xl:mb-8"
        >
          Jhon Mauro Zapata
        </h1>
        <p
          ref={titleRef}
          className="text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-sans font-medium text-white mb-3 lg:mb-4 xl:mb-5"
        >
          Tecnólogo en Desarrollo de Software
        </p>
        <p
          ref={taglineRef}
          className="text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl font-sans text-white max-w-xl lg:max-w-3xl xl:max-w-4xl mx-auto mb-6 lg:mb-8 xl:mb-10"
        >
          Construyendo aplicaciones web robustas, desde la base de datos hasta la interfaz, con enfoque en la escalabilidad.
        </p>
        <div ref={ctaRef}>
          <Button
            onClick={scrollToPortfolio}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6"
          >
            Ver Proyectos
          </Button>
        </div>
      </div>
    </section>
  );
}