'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { JSX } from 'react';
import { SheetClose } from 'components/ui/sheet';
import { useI18n } from 'src/i18n/I18nProvider';
import type { RouteKey } from 'src/i18n/types';

interface HeaderNavProps {
  readonly variant: 'desktop' | 'mobile';
}

interface NavItem {
  readonly route: RouteKey;
  readonly label: string;
  readonly matchPaths: readonly string[];
}

function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/es') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  if (pathname.startsWith('/es/')) return pathname.slice(3);
  return pathname;
}

function isItemActive(pathname: string, item: NavItem): boolean {
  const normalized = stripLocalePrefix(pathname);
  return item.matchPaths.some((matchPath) => {
    if (matchPath === '/') {
      return normalized === '/' || normalized.startsWith('/posts');
    }
    return normalized === matchPath || normalized.startsWith(`${matchPath}/`);
  });
}

export default function HeaderNav({ variant }: HeaderNavProps): JSX.Element {
  const pathname = usePathname() ?? '/';
  const { t, pathFor } = useI18n();

  const navItems: readonly NavItem[] = [
    { route: 'home', label: t.nav.articles, matchPaths: ['/'] },
    { route: 'projects', label: t.nav.projects, matchPaths: ['/proyectos', '/projects'] },
    { route: 'services', label: t.nav.services, matchPaths: ['/servicios', '/services'] },
    { route: 'about', label: t.nav.about, matchPaths: ['/sobre-mi', '/about'] },
  ];

  const normalizedPathname = stripLocalePrefix(pathname);

  if (variant === 'mobile') {
    return (
      <ul className="flex flex-col gap-6 flex-1 items-start py-10 font-serif text-2xl">
        {navItems.map((item) => {
          const active = isItemActive(pathname, item);
          const href = pathFor(item.route);
          return (
            <li key={item.route}>
              <SheetClose asChild>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'text-primary font-medium transition-colors'
                      : 'text-on-surface-variant hover:text-primary transition-colors'
                  }
                >
                  {item.label}
                </Link>
              </SheetClose>
            </li>
          );
        })}
        <li>
          <SheetClose asChild>
            <Link
              href={pathFor('contact')}
              aria-current={
                normalizedPathname === '/contacto' || normalizedPathname === '/contact'
                  ? 'page'
                  : undefined
              }
              className="text-primary hover:text-primary-fixed transition-colors"
            >
              {t.nav.contactCta}
            </Link>
          </SheetClose>
        </li>
      </ul>
    );
  }

  return (
    <nav
      aria-label={t.nav.ariaLabel}
      className="hidden md:flex items-center gap-8 font-sans text-sm text-on-surface-variant"
    >
      {navItems.map((item) => {
        const active = isItemActive(pathname, item);
        const href = pathFor(item.route);
        return (
          <Link
            key={item.route}
            href={href}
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
