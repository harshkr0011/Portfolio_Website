import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import ClientShell from '@/components/shared/client-shell';
import { personalInfo, socialLinks } from '@/data/profile';
import { safeJsonLd } from '@/lib/security';

export const metadata: Metadata = {
  metadataBase: new URL('https://harshkr0011.in'),
  title: {
    default: 'Harsh Kumar | Full-Stack Developer & AI Application Developer',
    template: '%s | Harsh Kumar',
  },
  description:
    'Official portfolio of Harsh Kumar — Full-Stack Developer (MERN, Next.js, Django, FastAPI), B.Tech CSE student at Lovely Professional University (Class of 2027), Perplexity Campus Partner, and Accenture campus select.',
  keywords: [
    'Harsh Kumar',
    'harshkr0011',
    'Full-Stack Developer',
    'MERN Stack Developer',
    'Next.js Developer',
    'AI Application Developer',
    'Lovely Professional University',
    'LPU CSE',
    'Software Engineer Portfolio',
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.domain }],
  creator: personalInfo.name,
  alternates: {
    canonical: 'https://harshkr0011.in',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://harshkr0011.in',
    siteName: 'Harsh Kumar — Portfolio',
    title: 'Harsh Kumar | Full-Stack Developer & AI Application Developer',
    description:
      'Building digital products that solve real problems. Explore production web applications, verified MongoDB & Credly credentials, engineering experience, and Accenture campus selection.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsh Kumar | Full-Stack Developer & AI Application Developer',
    description:
      'Full-Stack & AI Application Developer · B.Tech CSE @ LPU (2027) · Selected by Accenture.',
    creator: '@Harshkr04_19',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    alternateName: personalInfo.handle,
    url: personalInfo.domain,
    image: `${personalInfo.domain}${personalInfo.photoUrl}`,
    email: `mailto:${personalInfo.email}`,
    jobTitle: 'Full-Stack Developer',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Lovely Professional University',
      url: 'https://www.lpu.in/',
    },
    sameAs: socialLinks.map((s) => s.url),
    knowsAbout: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'TypeScript',
      'Python',
      'Django',
      'FastAPI',
      'Generative AI',
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/Favicon1.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-[#08090D] text-foreground">
        <ClientShell>{children}</ClientShell>
        <Toaster />
      </body>
    </html>
  );
}
