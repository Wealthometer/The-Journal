import { useState, useEffect } from 'react';
import { BlogPost } from '@/types/blog';

const STORAGE_KEY = 'blog_posts';

const defaultPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Mindful Living',
    slug: 'art-of-mindful-living',
    excerpt: 'Discover how small daily practices can transform your perspective and bring peace to your everyday life.',
    content: `<p>In our fast-paced world, the concept of mindful living has become more relevant than ever. It's not about escaping reality or sitting in meditation for hours—it's about being fully present in each moment.</p>
    
<h2>What is Mindful Living?</h2>
<p>Mindful living is the practice of bringing your full attention to the present moment. It means engaging with your experiences without judgment, whether you're eating breakfast, walking to work, or having a conversation with a friend.</p>

<h2>Simple Practices to Start Today</h2>
<p>Begin with just five minutes each morning. Before reaching for your phone, take a few deep breaths and set an intention for the day. Notice the quality of light in your room, the sounds around you, and how your body feels.</p>

<p>Throughout the day, create small anchors—moments where you pause and check in with yourself. This could be before each meal, during your commute, or in the moments before a meeting.</p>

<h2>The Benefits</h2>
<p>Regular mindfulness practice has been shown to reduce stress, improve focus, and enhance emotional regulation. But perhaps the greatest benefit is the richness it brings to everyday experiences—turning ordinary moments into opportunities for wonder.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    author: 'Sarah Mitchell',
    publishedAt: '2024-01-15',
    tags: ['Mindfulness', 'Wellness', 'Lifestyle'],
    isPublished: true
  },
  {
    id: '2',
    title: 'A Journey Through Autumn Colors',
    slug: 'journey-through-autumn-colors',
    excerpt: 'Exploring the vibrant palette of fall and the stories these changing leaves tell us about transition and beauty.',
    content: `<p>There's something magical about autumn that captures the heart. As the leaves transform from green to gold, orange, and crimson, we witness one of nature's most spectacular displays.</p>

<h2>The Science of Color Change</h2>
<p>The brilliant colors we see in fall are actually present in leaves all year long. They're simply hidden by the green chlorophyll. As days shorten and temperatures drop, chlorophyll breaks down, revealing the yellows, oranges, and reds that were there all along.</p>

<h2>Best Places to Experience Fall</h2>
<p>From the misty mountains of Vermont to the ancient forests of Kyoto, autumn creates breathtaking landscapes across the globe. Each region offers its own unique palette and atmosphere.</p>

<p>But you don't need to travel far to appreciate fall's beauty. A local park, a quiet neighborhood street, or even a single tree outside your window can offer moments of wonder if you take the time to truly see.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    author: 'James Chen',
    publishedAt: '2024-01-10',
    tags: ['Nature', 'Photography', 'Seasons'],
    isPublished: true
  },
  {
    id: '3',
    title: 'The Perfect Morning Ritual',
    slug: 'perfect-morning-ritual',
    excerpt: 'How to craft a morning routine that energizes your body, clears your mind, and sets the tone for success.',
    content: `<p>The way you start your morning sets the trajectory for your entire day. A thoughtful morning ritual isn't about rigid schedules—it's about creating space for what matters most to you.</p>

<h2>Building Your Ritual</h2>
<p>Start by identifying what makes you feel grounded and energized. For some, it's movement—a yoga flow or a brisk walk. For others, it might be quiet reflection with a journal and a cup of tea.</p>

<p>The key is consistency without rigidity. Your ritual should feel like a gift to yourself, not another item on your to-do list.</p>

<h2>Elements to Consider</h2>
<ul>
<li>Hydration: Start with a glass of water before reaching for coffee</li>
<li>Movement: Even five minutes of stretching can wake up your body</li>
<li>Stillness: A brief meditation or simply sitting with your thoughts</li>
<li>Nourishment: A wholesome breakfast prepared with attention</li>
</ul>`,
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    author: 'Emma Roberts',
    publishedAt: '2024-01-05',
    tags: ['Wellness', 'Productivity', 'Lifestyle'],
    isPublished: true
  }
];

export function useBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setPosts(JSON.parse(stored));
    } else {
      setPosts(defaultPosts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
    }
    setIsLoading(false);
  }, []);

  const savePosts = (newPosts: BlogPost[]) => {
    setPosts(newPosts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
  };

  const addPost = (post: Omit<BlogPost, 'id'>) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
    };
    savePosts([newPost, ...posts]);
    return newPost;
  };

  const updatePost = (id: string, updates: Partial<BlogPost>) => {
    const updatedPosts = posts.map(post =>
      post.id === id ? { ...post, ...updates } : post
    );
    savePosts(updatedPosts);
  };

  const deletePost = (id: string) => {
    savePosts(posts.filter(post => post.id !== id));
  };

  const getPostBySlug = (slug: string) => {
    return posts.find(post => post.slug === slug);
  };

  const getPublishedPosts = () => {
    return posts.filter(post => post.isPublished);
  };

  return {
    posts,
    isLoading,
    addPost,
    updatePost,
    deletePost,
    getPostBySlug,
    getPublishedPosts,
  };
}