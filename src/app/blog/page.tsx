import Link from 'next/link';
import { blogPosts } from '@/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { format } from 'date-fns';

export const metadata = {
  title: 'Engineering Blog',
  description: 'Technical notes and articles on full-stack engineering, React, Node.js, MongoDB, and applied AI by Harsh Kumar.',
  alternates: {
    canonical: 'https://harshkr0011.in/blog',
  },
};

export default function BlogPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <header className="mb-12 space-y-3 max-w-2xl">
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              Engineering Notes
            </p>
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
              Harsh Kumar&apos;s Tech Blog
            </h1>
            <p className="text-base text-muted-foreground">
              Articles and engineering notes on modern web systems, databases, and full-stack architecture.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <Card className="h-full flex flex-col glass-tier-2 hover:border-violet-400/45 transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardDescription className="mb-2">
                      <Badge variant="outline" className="font-code text-[11px] border-white/15">
                        {format(new Date(post.date), 'MMMM d, yyyy')}
                      </Badge>
                    </CardDescription>
                    <CardTitle className="font-headline text-lg group-hover:text-violet-300 transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
