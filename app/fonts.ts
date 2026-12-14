import { Epilogue, JetBrains_Mono, Newsreader, Open_Sans } from 'next/font/google';

export const newsreader = Newsreader({
  weight: ['400', '500'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  fallback: ['Georgia', 'ui-serif', 'serif'],
  variable: '--font-newsreader',
  display: 'swap',
});

export const epilogue = Epilogue({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
  variable: '--font-epilogue',
  display: 'swap',
});

export const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  style: ['normal'],
  fallback: ['ui-monospace', 'SFMono-Regular', 'monospace'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const openSans = Open_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  style: ['normal'],
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
  variable: '--font-open-sans',
  display: 'swap',
});
