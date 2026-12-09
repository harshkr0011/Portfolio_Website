import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts } from '@/data';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import PostBody from '@/components/blog/post-body';
import TableOfContents from '@/components/blog/table-of-contents';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return {};
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://harshkr0011.in/blog/${post.slug}`,
    },
  };
}

const getHeadings = (content: string) => {
  const headingLines = content.split('\n').filter((line) => line.match(/^##\s/));
  return headingLines.map((line) => ({
    text: line.replace(/^##\s/, ''),
  }));
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const headings = getHeadings(post.content);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="mb-8">
            <Link href="/blog">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
          </div>
          <article>
            <header className="mb-12 space-y-4">
              <Badge variant="secondary" className="font-code text-xs">
                {format(new Date(post.date), 'MMMM d, yyyy')}
              </Badge>
              <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight">
                {post.title}
              </h1>
            </header>

            <div className="grid lg:grid-cols-4 gap-8 md:gap-12">
              <aside className="hidden lg:block lg:col-span-1">
                <div className="sticky top-24">
                  <TableOfContents headings={headings} />
                </div>
              </aside>
              <div className="lg:col-span-3">
                <PostBody content={post.content} />
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
