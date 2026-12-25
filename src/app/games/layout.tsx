import { Bricolage_Grotesque } from 'next/font/google';
import { GamesNav } from '@/components/games/games-nav';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { getContent } from '@/lib/content-store';
import './games.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['700', '800'], display: 'swap', variable: '--font-games' });

export const revalidate = 3600;

export default async function GamesLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  return (
    <main className={`site gs ${display.variable}`} dir="ltr">
      <SiteHeader site={content.site} />
      <GamesNav />
      {children}
      <SiteFooter content={{ ...content, docs: [] }} />
    </main>
  );
}
