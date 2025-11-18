import { useEffect, useRef } from 'react';
import Logo1370503 from './Logos/1370503.png';
import CssLogo from './Logos/css3-logo-png-transparent.png';
import JQueryLogo from './Logos/jquery-logo-png--800.gif';
import MongoDBLogo from './Logos/mongodb_original_logo_icon_146424.png';
import n8nLogo from './Logos/n8n-logo-1.png';
import PHPMyAdminLogo from './Logos/phpMyAdmin-Logo.png';
import JavaScriptLogo from './Logos/png-javascript-badge-picture-8.png';
import PythonLogo from './Logos/Python-Logo.png';
import ReactLogo from './Logos/react-logo-png-img-react-logo-png-react-js-logo-png-transparent-png-1142x1027.png';
import shopifyLogo from './Logos/Shopify-Logo-PNG-File.png';
import TailwindCSSLogo from './Logos/tailwind-css-1024.png';

import { gsap } from 'gsap';

const skills = [
  { name: 'HTML5', icon: Logo1370503 },
  { name: 'JavaScript', icon: JavaScriptLogo },
  { name: 'React', icon: ReactLogo },
  { name: 'Tailwind', icon: TailwindCSSLogo },
  { name: 'CSS', icon: CssLogo },
  { name: 'jQuery', icon: JQueryLogo },
  { name: 'MongoDB', icon: MongoDBLogo },
  { name: 'phpMyAdmin', icon: PHPMyAdminLogo },
  { name: 'n8n', icon: n8nLogo },
  { name: 'Python', icon: PythonLogo },
  { name: 'Shopify', icon: shopifyLogo },
];

export default function SkillsCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const totalWidth = carousel.scrollWidth / 2;

    gsap.to(carousel, {
      x: -totalWidth,
      duration: 30,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  return (
      <div
        className="overflow-hidden bg-gradient-to-r from-background via-tertiary to-background py-8 lg:py-10 xl:py-12 my-8 lg:my-10 xl:my-12"
        style={{
          position: 'relative',
          left: '50%',
          right: '50%',
          marginLeft: '-51vw',
          marginRight: '-50vw',
          width: '100vw',
          overflowX: 'hidden',
        }}
      >
      <div
        ref={carouselRef}
        className="flex gap-8 lg:gap-10 xl:gap-12"
        style={{ width: 'fit-content' }}
      >
        {/* Duplicamos los items para el efecto infinito */}
        {[...skills, ...skills].map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center min-w-[120px] lg:min-w-[140px] xl:min-w-[160px] group flex-shrink-0"
          >
            <div className="mb-3 lg:mb-4 transform group-hover:scale-110 transition-transform duration-300">
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-20 h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 object-contain"
              />
            </div>
            <p className="text-sm lg:text-base xl:text-lg font-medium text-foreground/80 group-hover:text-primary transition-colors">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
 