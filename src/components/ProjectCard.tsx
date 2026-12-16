import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Project } from '../stores/ProjectStore';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const navigate = useNavigate();

  const openLink = (url?: string) => (event: MouseEvent) => {
    event.stopPropagation();
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (featured) {
    return (
      <Card
        onClick={() => navigate(`/project/${project.id}`)}
        className="group cursor-pointer overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl bg-card text-card-foreground border-border md:col-span-2 lg:col-span-3"
      >
        <div className="flex flex-col lg:flex-row">
          <div className="relative lg:w-1/2 overflow-hidden">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-64 lg:h-full min-h-[16rem] object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="lg:w-1/2 p-6 lg:p-8 xl:p-10 flex flex-col justify-center">
            <span className="self-start mb-3 lg:mb-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wide">
              Proyecto destacado
            </span>
            <h3 className="text-2xl lg:text-3xl xl:text-4xl font-headline font-bold text-card-foreground mb-3 lg:mb-4">
              {project.title}
            </h3>
            <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-4 lg:mb-5">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-5 lg:mb-6">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-tertiary text-tertiary-foreground rounded-full text-xs lg:text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              {project.projectUrl && (
                <Button
                  onClick={openLink(project.projectUrl)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Ver demo
                </Button>
              )}
              {project.repoUrl && (
                <Button
                  variant="outline"
                  onClick={openLink(project.repoUrl)}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Ver código
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      onClick={() => navigate(`/project/${project.id}`)}
      className="group cursor-pointer overflow-hidden transition-all duration-300 ease-in-out hover:scale-[1.03] bg-card text-card-foreground border-border"
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-48 lg:h-56 xl:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <h3 className="text-xl font-headline font-semibold text-white">
            {project.title}
          </h3>
        </div>
      </div>
      <CardContent className="p-5 lg:p-6 xl:p-7">
        <h3 className="text-lg lg:text-xl xl:text-2xl font-headline font-semibold text-card-foreground mb-2 lg:mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-xs lg:text-sm xl:text-base text-muted-foreground leading-relaxed">
          {project.description}
        </p>
      </CardContent>
      <CardFooter className="px-5 pb-5 lg:px-6 lg:pb-6 xl:px-7 xl:pb-7">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 lg:px-3 lg:py-1.5 xl:px-4 xl:py-1.5 bg-tertiary text-tertiary-foreground rounded-full text-xs lg:text-xs xl:text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
