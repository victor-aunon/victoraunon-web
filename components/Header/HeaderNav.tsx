'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { JSX } from 'react';

interface HeaderNavProps {
  readonly variant: 'desktop' | 'mobile';
}

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly matchPath: string | null;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'Artículos', matchPath: '/' },
  { href: '/proyectos', label: 'Proyectos', matchPath: '/proyectos' },
  { href: '/services', label: 'Servicios', matchPath: '/services' },
  { href: '/about', label: 'Sobre mí', matchPath: '/about' },
];

function isItemActive(pathname: string, item: NavItem): boolean {
  if (!item.matchPath) return false;
  if (item.matchPath === '/') {
    return pathname === '/' || pathname.startsWith('/posts');
  }
  return pathname === item.matchPath || pathname.startsWith(`${item.matchPath}/`);
}

export default function HeaderNav({ variant }: HeaderNavProps): JSX.Element {
  const pathname = usePathname() ?? '/';

  if (variant === 'mobile') {
    return (
      <ul className="flex flex-col gap-6 flex-1 items-start py-10 font-serif text-2xl">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(pathname, item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'text-primary font-medium transition-colors'
                    : 'text-on-surface-variant hover:text-primary transition-colors'
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <Link
            href="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            className="text-primary hover:text-primary-fixed transition-colors"
          >
            Contáctame
          </Link>
        </li>
      </ul>
    );
  }

  return (
    <nav
      aria-label="Navegación principal"
      className="hidden md:flex items-center gap-8 font-sans text-sm text-on-surface-variant"
    >
      {NAV_ITEMS.map((item) => {
        const active = isItemActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={
              active
                ? 'text-primary font-medium transition-colors'
                : 'hover:text-on-surface transition-colors'
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
