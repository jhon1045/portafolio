import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MailIcon, LinkedinIcon, GithubIcon, Instagram, SendIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

gsap.registerPlugin(ScrollTrigger);

const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const form = formRef.current;
    const links = linksRef.current;

    if (!section || !headline || !form || !links) return;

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
      [form, links],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      }
    );
  }, []);

  const onSubmit = (data: ContactFormData) => {
    console.log('Form submitted:', data);
    setShowConfirmation(true);
    reset();

    setTimeout(() => {
      setShowConfirmation(false);
    }, 5000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-28 xl:py-32 px-8 lg:px-12 xl:px-16 bg-background text-foreground"
    >
      <div className="container mx-auto max-w-3xl lg:max-w-5xl xl:max-w-6xl">
        <h2
          ref={headlineRef}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-headline font-bold text-foreground mb-10 lg:mb-12 xl:mb-14 text-center"
        >
          Contáctame
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-12">
          <Card ref={formRef} className="bg-card text-card-foreground border-border">
            <CardContent className="p-6 lg:p-7 xl:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 lg:space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs lg:text-sm xl:text-base font-medium text-foreground mb-1.5 lg:mb-2">
                    Nombre
                  </label>
                  <Input
                    id="name"
                    {...register('name')}
                    placeholder="Tu nombre"
                    className="bg-background text-foreground border-border h-9 lg:h-10 xl:h-11 text-sm lg:text-base"
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs lg:text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs lg:text-sm xl:text-base font-medium text-foreground mb-1.5 lg:mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="tu@email.com"
                    className="bg-background text-foreground border-border h-9 lg:h-10 xl:h-11 text-sm lg:text-base"
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs lg:text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs lg:text-sm xl:text-base font-medium text-foreground mb-1.5 lg:mb-2">
                    Mensaje
                  </label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    placeholder="Tu mensaje..."
                    rows={4}
                    className="bg-background text-foreground border-border resize-none text-sm lg:text-base min-h-[100px] lg:min-h-[120px] xl:min-h-[140px]"
                  />
                  {errors.message && (
                    <p className="text-destructive text-xs lg:text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-9 lg:h-10 xl:h-11 text-sm lg:text-base"
                >
                  <SendIcon className="mr-2 h-4 w-4 lg:h-5 lg:w-5" strokeWidth={1.5} />
                  Enviar Mensaje
                </Button>

                {showConfirmation && (
                  <div className="p-4 bg-success/10 border border-success rounded-lg text-center">
                    <p className="text-success font-medium">
                      ¡Gracias por tu mensaje! Te responderé pronto.
                    </p>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          <div ref={linksRef} className="space-y-4 lg:space-y-5">
            <h3 className="text-xl lg:text-2xl xl:text-3xl font-headline font-semibold text-foreground mb-4 lg:mb-5">
              Otras formas de contacto
            </h3>

            <a
              href="mailto:jhmazaja14@gmail.com"
              className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 xl:p-5 bg-card text-card-foreground border border-border rounded-lg transition-all duration-200 ease-in-out hover:bg-muted hover:scale-[1.02] group"
            >
              <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <MailIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-medium text-sm lg:text-base xl:text-lg text-foreground group-hover:text-primary transition-colors">
                  Email
                </p>
                <p className="text-xs lg:text-sm xl:text-base text-muted-foreground">jhmazaja14@gmail.com</p>
              </div>
            </a>


            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/jhmazaja14/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 xl:p-5 bg-card text-card-foreground border border-border rounded-lg transition-all duration-200 ease-in-out hover:bg-muted hover:scale-[1.02] group"
            >
              <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <Instagram className="h-5 w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-medium text-sm lg:text-base xl:text-lg text-foreground group-hover:text-primary transition-colors">
                  Instagram
                </p>
                <p className="text-xs lg:text-sm xl:text-base text-muted-foreground">instagram.com/jhmazaja14/</p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/itdeveloperfullstack/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 xl:p-5 bg-card text-card-foreground border border-border rounded-lg transition-all duration-200 ease-in-out hover:bg-muted hover:scale-[1.02] group"
            >
              <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <LinkedinIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-medium text-sm lg:text-base xl:text-lg text-foreground group-hover:text-primary transition-colors">
                  LinkedIn
                </p>
                <p className="text-xs lg:text-sm xl:text-base text-muted-foreground">linkedin.com/in/itdeveloperfullstack/</p>
              </div>
            </a>

             


            <a
              href="https://github.com/jhon1045"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 xl:p-5 bg-card text-card-foreground border border-border rounded-lg transition-all duration-200 ease-in-out hover:bg-muted hover:scale-[1.02] group"
            >
              <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <GithubIcon className="h-5 w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-medium text-sm lg:text-base xl:text-lg text-foreground group-hover:text-primary transition-colors">
                  GitHub
                </p>
                <p className="text-xs lg:text-sm xl:text-base text-muted-foreground">github.com/jhon1045</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}