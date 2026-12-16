import Link from 'next/link';

import type { JSX } from 'react';

export default function Footer(): JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto w-full bg-surface-container-lowest border-t border-outline-variant/30 py-12">
      <div className="max-w-6xl mx-auto px-5 md:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-md">
            <span className="font-sans text-lg font-semibold text-on-surface">Víctor Auñón</span>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              Arquitectura de software, artesanía digital y diseño de interfaces con peso táctil.
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-outline">
              <li>
                <a
                  href="https://github.com/victor-aunon"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/angelaunon/?locale=es-ES"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <Link href="/posts" className="hover:text-primary transition-colors">
                  Archivo
                </Link>
              </li>
              <li>
                <Link href="/sobre-mi" className="hover:text-primary transition-colors">
                  Sobre mí
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-primary transition-colors">
                  Aviso legal
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-primary transition-colors">
                  Política de cookies
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-outline-variant/20 font-mono text-xs text-outline">
          <p>
            Tipografía compuesta en Newsreader &amp; Epilogue. Alojado de forma sobria y ligera.
          </p>
          <p>{`Víctor Auñón © ${year}`}</p>
        </div>
      </div>
    </footer>
  );
}
