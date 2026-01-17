import { BlogLayout } from '@/components/blog/BlogLayout';
import { BlogCard } from '@/components/blog/BlogCard';
import { FeaturedPost } from '@/components/blog/FeaturedPost';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { isLoading, getPublishedPosts } = useBlogPosts();
  const publishedPosts = getPublishedPosts();
  const [featuredPost, ...otherPosts] = publishedPosts;

  return (
    <BlogLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground mb-4">
            The Journal
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Thoughtful perspectives on life, creativity, and the pursuit of meaning.
          </p>
        </section>

        {isLoading ? (
          <div className="space-y-8">
            <Skeleton className="h-96 w-full rounded-xl" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          </div>
        ) : publishedPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {featuredPost && (
              <section className="mb-16">
                <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-6">
                  Featured Story
                </h2>
                <FeaturedPost post={featuredPost} />
              </section>
            )}

            {/* Recent Posts */}
            {otherPosts.length > 0 && (
              <section>
                <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-6">
                  Recent Stories
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {otherPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </BlogLayout>
  );
}