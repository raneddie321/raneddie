import type { Metadata } from 'next';
import { JsonLd, pageMeta, webPageLd } from '@/lib/seo';
import { LegalPage } from '@/components/legal-page';
import { GIMBLY_PRIVACY_MD, GIMBLY_PRIVACY_UPDATED } from '@/lib/legal/gimbly-privacy';

export const revalidate = 600;
const description = 'How the Gimbly Android AI agent handles your data, API keys, screen content and permissions.';
export const metadata: Metadata = pageMeta({ title: 'Gimbly Privacy Policy', description, path: '/docs/gimbly/privacy' });

export default function GimblyPrivacyPage() {
  return (
    <>
      <JsonLd data={webPageLd({ name: 'Gimbly Privacy Policy', description, path: '/docs/gimbly/privacy' })} />
      <LegalPage title="Gimbly Privacy Policy" updated={GIMBLY_PRIVACY_UPDATED} markdown={GIMBLY_PRIVACY_MD} />
    </>
  );
}
