import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useProjectStore } from '../stores/ProjectStore';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold text-foreground mb-4">
            Proyecto no encontrado
          </h1>
          <Button
            onClick={() => navigate('/')}
            className="bg-primary text-primary-foreground"
          >
            <ArrowLeftIcon className="mr-2 h-5 w-5" strokeWidth={1.5} />
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-8 py-4">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="bg-transparent text-foreground hover:bg-muted"
          >
            <ArrowLeftIcon className="mr-2 h-5 w-5" strokeWidth={1.5} />
            Volver
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-8 lg:px-12 xl:px-16 py-12 lg:py-14 xl:py-16">
        <div className="max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-headline font-bold text-foreground mb-4 lg:mb-5 xl:mb-6">
            {project.title}
          </h1>

          <div className="mb-6 lg:mb-7 xl:mb-8">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-auto rounded-lg object-cover"
              loading="lazy"
            />
          </div>

          <Card className="mb-6 lg:mb-7 xl:mb-8 bg-card text-card-foreground">
            <CardContent className="p-6 lg:p-7 xl:p-8">
              <h2 className="text-xl lg:text-2xl xl:text-3xl font-headline font-semibold text-foreground mb-3 lg:mb-4">
                Descripción del Proyecto
              </h2>
              <p className="text-sm lg:text-base xl:text-lg text-foreground leading-relaxed mb-4 lg:mb-5 xl:mb-6">
                {project.fullDescription}
              </p>

              <h3 className="text-lg lg:text-xl xl:text-2xl font-headline font-semibold text-foreground mb-2 lg:mb-3">
                Herramientas Utilizadas
              </h3>
              <div className="flex flex-wrap gap-2 mb-4 lg:mb-5 xl:mb-6">
                {project.tools.map((tool, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 lg:px-4 lg:py-2 xl:px-5 xl:py-2 bg-tertiary text-tertiary-foreground rounded-full text-xs lg:text-sm xl:text-base font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-headline font-semibold text-foreground mb-3">
                Desafíos
              </h3>
              <p className="text-sm lg:text-base xl:text-lg text-foreground leading-relaxed mb-4 lg:mb-5 xl:mb-6">
                {project.challenges}
              </p>

              <h3 className="text-xl font-headline font-semibold text-foreground mb-3">
                Resultados
              </h3>
              <p className="text-sm lg:text-base xl:text-lg text-foreground leading-relaxed">
                {project.results}
              </p>
            </CardContent>
          </Card>

           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => navigate('/')}
              className="bg-primary text-primary-foreground h-9 lg:h-10 xl:h-11 text-sm lg:text-base px-6 lg:px-7 xl:px-8 w-full sm:w-auto"
            >
              Ver más proyectos
            </Button>
            {project.repoUrl && (
              <Button
                onClick={() => window.open(project.repoUrl, '_blank')}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-9 lg:h-10 xl:h-11 text-sm lg:text-base px-6 lg:px-7 xl:px-8 w-full sm:w-auto"
              >
                Ver Código
              </Button>
            )}
            {project.projectUrl && (
              <Button
                onClick={() => window.open(project.projectUrl, '_blank')}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-9 lg:h-10 xl:h-11 text-sm lg:text-base px-6 lg:px-7 xl:px-8 w-full sm:w-auto"
              >
                Ver Demo
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
