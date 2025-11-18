import { useState, useEffect } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['hero', 'about', 'portfolio', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'about', label: 'Sobre Mí' },
    { id: 'portfolio', label: 'Proyectos' },
    { id: 'resume', label: 'Currículum' },
    { id: 'contact', label: 'Contacto' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral/95 backdrop-blur supports-[backdrop-filter]:bg-neutral/90 border-b border-gray-800'
          : 'bg-neutral'
      }`}
    >
      <nav className="container mx-auto px-8 py-4 flex items-center justify-between min-h-[64px]">
        <button
          onClick={() => scrollToSection('hero')}
          className="text-xl font-headline font-bold text-neutral-foreground hover:text-primary transition-colors cursor-pointer"
        >
          J-M-Z
        </button>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="flex gap-2">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuLink asChild>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer rounded-md ${
                      activeSection === item.id
                        ? 'text-primary bg-gray-800'
                        : 'text-neutral-foreground hover:text-primary hover:bg-gray-800'
                    }`}
                  >
                    {item.label}
                  </button>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile MenuIcon */}
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden bg-transparent text-neutral-foreground hover:bg-gray-800"
            >
              {mobileMenuOpen ? (
                <XIcon className="h-6 w-6" strokeWidth={1.5} />
              ) : (
                <MenuIcon className="h-6 w-6" strokeWidth={1.5} />
              )}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-neutral text-neutral-foreground border-gray-800 w-full max-w-sm">
            <NavigationMenu className="w-full">
              <NavigationMenuList className="flex flex-col gap-2 w-full">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.id} className="w-full">
                    <NavigationMenuLink asChild>
                      <button
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left px-4 py-3 text-base font-medium transition-colors cursor-pointer rounded-md ${
                          activeSection === item.id
                            ? 'text-primary bg-gray-800'
                            : 'text-neutral-foreground hover:text-primary hover:bg-gray-800'
                        }`}
                      >
                        {item.label}
                      </button>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </DialogContent>
        </Dialog>
      </nav>
    </header>
  );
}