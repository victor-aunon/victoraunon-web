import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Social } from 'components/Social';
import { Sheet, SheetContent, SheetFooter, SheetTrigger } from 'components/ui/sheet';

import type { JSX } from 'react';

export default function Header(): JSX.Element {
  const imageSize = 56;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-md border-b border-outline-variant/30">
      <div className="h-20 w-full max-w-6xl mx-auto px-5 md:px-12 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <span className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-primary-container/40 shadow-sm shrink-0 block">
            <Image
              src={`https://github.com/victor-aunon.png?size=${imageSize * 3}`}
              width={imageSize}
              height={imageSize}
              alt="Photo of Víctor Auñón"
              className="w-full h-full object-cover object-center origin-center scale-140"
            />
          </span>
          <span
            id="site-name"
            className="font-sans text-base md:text-lg font-medium tracking-tight text-on-surface"
          >
            <span className="text-outline font-normal mr-1.5">·</span>
            <span className="text-primary-container group-hover:text-primary transition-colors">
              Víctor Auñón
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 font-sans text-sm text-on-surface-variant"
        >
          <Link href="/" className="text-primary font-medium transition-colors">
            Artículos
          </Link>
          <Link href="/#proyectos" className="hover:text-on-surface transition-colors">
            Proyectos
          </Link>
          <Link href="/#servicios" className="hover:text-on-surface transition-colors">
            Servicios
          </Link>
          <Link href="/about" className="hover:text-on-surface transition-colors">
            Sobre mí
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200"
          >
            Contáctame
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Abrir menú de navegación"
                className="inline-flex md:hidden items-center justify-center p-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-on-surface-variant hover:text-primary transition-colors"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex flex-col bg-surface border-l border-outline-variant/40 w-72 px-6">
              <ul className="flex flex-col gap-6 flex-1 items-start py-10 font-serif text-2xl">
                <li>
                  <Link href="/" className="text-on-surface hover:text-primary transition-colors">
                    Artículos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#proyectos"
                    className="text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Proyectos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#servicios"
                    className="text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Sobre mí
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-primary hover:text-primary-fixed transition-colors"
                  >
                    Contáctame
                  </Link>
                </li>
              </ul>
              <SheetFooter>
                <Social parent="navbar" />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
