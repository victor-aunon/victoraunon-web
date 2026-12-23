import { describe, expect, it } from 'vite-plus/test';
import { getDictionary } from 'src/i18n/getDictionary';
import {
  getLocalizedPath,
  isValidLocale,
  localizeHref,
  resolveI18nRoute,
  switchLocalePath,
} from 'src/i18n/routing';

describe('src/i18n/routing', () => {
  it('validates supported locales', () => {
    expect(isValidLocale('es')).toBe(true);
    expect(isValidLocale('en')).toBe(true);
    expect(isValidLocale('fr')).toBe(false);
  });

  it('builds localized paths with as-needed prefix', () => {
    expect(getLocalizedPath('home', 'es')).toBe('/');
    expect(getLocalizedPath('home', 'en')).toBe('/en');
    expect(getLocalizedPath('projects', 'es')).toBe('/proyectos');
    expect(getLocalizedPath('projects', 'en')).toBe('/en/projects');
    expect(getLocalizedPath('services', 'es')).toBe('/servicios');
    expect(getLocalizedPath('services', 'en')).toBe('/en/services');
    expect(getLocalizedPath('about', 'es')).toBe('/sobre-mi');
    expect(getLocalizedPath('about', 'en')).toBe('/en/about');
    expect(getLocalizedPath('contact', 'es')).toBe('/contacto');
    expect(getLocalizedPath('contact', 'en')).toBe('/en/contact');
    expect(getLocalizedPath('privacy', 'es')).toBe('/privacidad');
    expect(getLocalizedPath('privacy', 'en')).toBe('/en/privacy');
    expect(getLocalizedPath('posts', 'en', 'mi-post')).toBe('/en/posts/mi-post');
  });

  it('switches paths cleanly between ES and EN', () => {
    expect(switchLocalePath('/', 'en')).toBe('/en');
    expect(switchLocalePath('/en', 'es')).toBe('/');
    expect(switchLocalePath('/proyectos', 'en')).toBe('/en/projects');
    expect(switchLocalePath('/en/projects', 'es')).toBe('/proyectos');
    expect(switchLocalePath('/servicios', 'en')).toBe('/en/services');
    expect(switchLocalePath('/en/services', 'es')).toBe('/servicios');
    expect(switchLocalePath('/sobre-mi', 'en')).toBe('/en/about');
    expect(switchLocalePath('/en/about', 'es')).toBe('/sobre-mi');
    expect(switchLocalePath('/contacto', 'en')).toBe('/en/contact');
    expect(switchLocalePath('/en/contact', 'es')).toBe('/contacto');
    expect(switchLocalePath('/privacidad', 'en')).toBe('/en/privacy');
    expect(switchLocalePath('/en/privacy', 'es')).toBe('/privacidad');
    expect(switchLocalePath('/posts/arquitectura', 'en')).toBe('/en/posts/arquitectura');
    expect(switchLocalePath('/en/posts/arquitectura', 'es')).toBe('/posts/arquitectura');
  });

  it('localizes internal hrefs while preserving external links', () => {
    expect(localizeHref('/proyectos', 'en')).toBe('/en/projects');
    expect(localizeHref('/services', 'es')).toBe('/servicios');
    expect(localizeHref('/contacto', 'en')).toBe('/en/contact');
    expect(localizeHref('/contact', 'es')).toBe('/contacto');
    expect(localizeHref('/contact', 'en')).toBe('/en/contact');
    expect(localizeHref('/privacidad', 'en')).toBe('/en/privacy');
    expect(localizeHref('/privacy', 'es')).toBe('/privacidad');
    expect(localizeHref('/privacy', 'en')).toBe('/en/privacy');
    expect(localizeHref('https://github.com/victor-aunon', 'en')).toBe(
      'https://github.com/victor-aunon',
    );
  });

  it('redirects bare English slugs to /en/* with 308', () => {
    expect(resolveI18nRoute('/projects')).toEqual({
      action: 'redirect',
      destination: '/en/projects',
      status: 308,
    });
    expect(resolveI18nRoute('/services')).toEqual({
      action: 'redirect',
      destination: '/en/services',
      status: 308,
    });
    expect(resolveI18nRoute('/about')).toEqual({
      action: 'redirect',
      destination: '/en/about',
      status: 308,
    });
    expect(resolveI18nRoute('/contact')).toEqual({
      action: 'redirect',
      destination: '/en/contact',
      status: 308,
    });
    expect(resolveI18nRoute('/privacy')).toEqual({
      action: 'redirect',
      destination: '/en/privacy',
      status: 308,
    });
  });

  it('redirects explicit /es/* and Spanish slugs under /en/* to canonical URLs', () => {
    expect(resolveI18nRoute('/es')).toEqual({
      action: 'redirect',
      destination: '/',
      status: 308,
    });
    expect(resolveI18nRoute('/es/proyectos')).toEqual({
      action: 'redirect',
      destination: '/proyectos',
      status: 308,
    });
    expect(resolveI18nRoute('/es/contacto')).toEqual({
      action: 'redirect',
      destination: '/contacto',
      status: 308,
    });
    expect(resolveI18nRoute('/es/contact')).toEqual({
      action: 'redirect',
      destination: '/contacto',
      status: 308,
    });
    expect(resolveI18nRoute('/es/privacidad')).toEqual({
      action: 'redirect',
      destination: '/privacidad',
      status: 308,
    });
    expect(resolveI18nRoute('/es/privacy')).toEqual({
      action: 'redirect',
      destination: '/privacidad',
      status: 308,
    });
    expect(resolveI18nRoute('/en/proyectos')).toEqual({
      action: 'redirect',
      destination: '/en/projects',
      status: 308,
    });
    expect(resolveI18nRoute('/en/servicios')).toEqual({
      action: 'redirect',
      destination: '/en/services',
      status: 308,
    });
    expect(resolveI18nRoute('/en/sobre-mi')).toEqual({
      action: 'redirect',
      destination: '/en/about',
      status: 308,
    });
    expect(resolveI18nRoute('/en/contacto')).toEqual({
      action: 'redirect',
      destination: '/en/contact',
      status: 308,
    });
    expect(resolveI18nRoute('/en/privacidad')).toEqual({
      action: 'redirect',
      destination: '/en/privacy',
      status: 308,
    });
  });

  it('rewrites Spanish unprefixed paths and localized English slugs to internal canonical routes', () => {
    expect(resolveI18nRoute('/')).toEqual({
      action: 'rewrite',
      destination: '/es',
    });
    expect(resolveI18nRoute('/proyectos')).toEqual({
      action: 'rewrite',
      destination: '/es/proyectos',
    });
    expect(resolveI18nRoute('/servicios')).toEqual({
      action: 'rewrite',
      destination: '/es/servicios',
    });
    expect(resolveI18nRoute('/contacto')).toEqual({
      action: 'rewrite',
      destination: '/es/contact',
    });
    expect(resolveI18nRoute('/privacidad')).toEqual({
      action: 'rewrite',
      destination: '/es/privacy',
    });
    expect(resolveI18nRoute('/en/projects')).toEqual({
      action: 'rewrite',
      destination: '/en/proyectos',
    });
    expect(resolveI18nRoute('/en/services')).toEqual({
      action: 'rewrite',
      destination: '/en/servicios',
    });
    expect(resolveI18nRoute('/en/about')).toEqual({
      action: 'rewrite',
      destination: '/en/sobre-mi',
    });
    expect(resolveI18nRoute('/en')).toEqual({ action: 'next' });
    expect(resolveI18nRoute('/en/contact')).toEqual({ action: 'next' });
    expect(resolveI18nRoute('/en/privacy')).toEqual({ action: 'next' });
    expect(resolveI18nRoute('/en/posts/mi-post')).toEqual({ action: 'next' });
  });

  it('provides complete dictionaries for both locales', () => {
    const es = getDictionary('es');
    const en = getDictionary('en');
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
    expect(es.nav.projects).toBe('Proyectos');
    expect(en.nav.projects).toBe('Projects');
  });
});
