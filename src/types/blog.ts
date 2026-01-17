export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  tags: string[];
  isPublished: boolean;
}

export interface BlogImage {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
}