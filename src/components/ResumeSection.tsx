import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DownloadIcon } from 'lucide-react';
// El componente Button de Shadcn/UI ya no es necesario para el link
// import { Button } from '@/components/ui/button'; 
import { Card, CardContent } from '@/components/ui/card';

gsap.registerPlugin(ScrollTrigger);

type Milestone = {
  year: string;
  title: string;
  company: string;
  description: string;
  stack?: string[];
};

const milestones: Milestone[] = [
  {
    year: '2010 - 2016',
    title: 'Bachiller Académico', // Corregido por Bachiller Académico
    company: 'Normal Superior de Jerico',
    description:
      "Finalización exitosa del ciclo de educación secundaria (Bachiller Académico).",
  },
  {
    year: '2017 - 2019',
    title: 'Desarrollador Frontend (Curso Intensivo)', // Clarificado
    company: 'Udemy',
    description:
      "Formación intensiva en el desarrollo de interfaces responsivas y accesibles utilizando HTML5, CSS y JavaScript. Énfasis en la arquitectura de componentes y diseño modular.",
  },
  {
    year: '2020 - 2025',
    title: 'Tecnólogo en Desarrollo de Software', // Título más formal
    company: 'Institución Universitaria Digital de Antioquia',
    description:
      'Formación integral en el ciclo de vida del desarrollo de software (SDLC). Experiencia práctica en el diseño de arquitecturas Front-End y la implementación de servicios Back-End robustos, escalables y orientados a soluciones.',
  },
  {
    year: 'ENE - JUL - 2025',
    title: 'Desarrollador Full Stack (práctica profesional)',
    company: 'Concept BPO',
    description:
      'Desarrollé el panel administrativo de una aplicación de facturación de 5 módulos (facturas, clientes, campañas, conceptos y unidades de cobro) en PHP con PDO, AJAX y MySQL. Implementé autenticación con sesiones y control de acceso por roles, y refactoricé interfaces para mejorar el rendimiento de los módulos entregados.',
    stack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'jQuery', 'React'],
  },
  {
    year: 'DIC 2025 - DIC 2026',
    title: 'Soporte técnico (Operations Customer Expert 1)',
    company: 'Teleperformance',
    description:
      'Atendí clientes de España en servicios de router, decodificador y datos móviles, con diagnóstico de fallas en redes ADSL, FTTH y FTTR. Diagnostiqué y resolví fallas en equipos CPE, ONT y STB, direccionamiento IP y cableado estructurado (RJ45, RJ11). Gestioné tickets e incidencias hasta el cierre, con resolución en primera línea, documentación de casos y cumplimiento de KPIs.',
  },
];

export default function ResumeSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const timeline = timelineRef.current;

    if (!section || !headline || !timeline) return;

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
      timeline.children,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: timeline,
          start: 'top 85%',
        },
      }
    );
  }, []);

  // La función handleDownloadCV ha sido ELIMINADA y reemplazada por un link <a>
  // La ruta al archivo CV-Act-2025.pdf debe existir en tu carpeta /public

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-28 xl:py-32 px-8 lg:px-12 xl:px-16 bg-tertiary text-tertiary-foreground"
    >
      <div className="container mx-auto max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <h2
          ref={headlineRef}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-headline font-bold text-tertiary-foreground mb-10 lg:mb-12 xl:mb-14 text-center"
        >
          Currículum / Experiencia
        </h2>

        <div ref={timelineRef} className="space-y-6 lg:space-y-7 xl:space-y-8 mb-8 lg:mb-10 xl:mb-12">
          {milestones.map((milestone, index) => (
            <Card key={index} className="bg-background text-foreground border-border">
              <CardContent className="p-5 md:p-6 lg:p-7 xl:p-8">
                <div className="flex flex-col md:flex-row md:items-start gap-3 lg:gap-4 xl:gap-5">
                  <div className="md:min-w-40 lg:min-w-44 xl:min-w-48 flex-shrink-0">
                    <span className="inline-block whitespace-nowrap px-3 py-1.5 lg:px-4 lg:py-2 xl:px-5 xl:py-2 bg-primary text-primary-foreground rounded-full text-xs lg:text-sm xl:text-base font-semibold">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg lg:text-xl xl:text-2xl font-headline font-semibold text-foreground mb-1.5 lg:mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-sm lg:text-base xl:text-lg font-medium text-primary mb-2 lg:mb-3">
                      {milestone.company}
                    </p>
                    <p className="text-xs lg:text-sm xl:text-base text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                    {milestone.stack && (
                      <div className="flex flex-wrap gap-2 mt-3 lg:mt-4">
                        {milestone.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 lg:px-3 lg:py-1 rounded-full bg-primary/10 text-primary text-xs lg:text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          {/* CAMBIO CLAVE: Se usa <a> con estilos de botón para descarga directa. */}
          <a
            href="/Hoja-Vida.pdf" // Ruta al archivo en la carpeta public
            download="Hoja-Vida.pdf" // Nombre del archivo al descargarse
            // Clases de Tailwind para replicar la apariencia de Button size="lg"
            className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors h-12 px-6 py-6 
                       bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8"
            role="button"
          >
            <DownloadIcon className="mr-2 h-5 w-5" strokeWidth={1.5} />
            Descargar CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
