import { MailIcon, LinkedinIcon, GithubIcon, Instagram, Music } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 lg:py-10 xl:py-12 px-8 lg:px-12 xl:px-16 bg-neutral text-neutral-foreground border-t border-gray-800">
      <div className="container mx-auto max-w-5xl lg:max-w-6xl xl:max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-5">
          <p className="text-xs lg:text-sm xl:text-base text-neutral-foreground">
            © {currentYear} J-M-Z. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-4 lg:gap-5 xl:gap-6">
            <a
              href="mailto:jhmazaja14@gmail.com"
              className="text-neutral-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              aria-label="Email"
            >
              <MailIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-6 xl:w-6" strokeWidth={1.5} />
            </a>
            <a
              href="https://www.linkedin.com/in/itdeveloperfullstack/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-6 xl:w-6" strokeWidth={1.5} />
            </a>
            <a
              href="https://github.com/jhon1045"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              aria-label="GitHub"
            >
              <GithubIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-6 xl:w-6" strokeWidth={1.5} />
            </a>
            <a
              href="https://www.instagram.com/jhmazaja14/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5 lg:h-6 lg:w-6 xl:h-6 xl:w-6" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}