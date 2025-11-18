import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Project } from '../stores/projectStore';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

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