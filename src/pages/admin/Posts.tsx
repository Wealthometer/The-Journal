import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function Posts() {
  const { posts, deletePost, updatePost } = useBlogPosts();
  const { toast } = useToast();

  const handleDelete = (id: string, title: string) => {
    deletePost(id);
    toast({
      title: 'Post deleted',
      description: `"${title}" has been deleted.`,
    });
  };

  const togglePublish = (id: string, isPublished: boolean) => {
    updatePost(id, { isPublished: !isPublished });
    toast({
      title: isPublished ? 'Post unpublished' : 'Post published',
      description: isPublished
        ? 'The post is now a draft.'
        : 'The post is now live on your blog.',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-semibold text-foreground mb-2">
              Posts
            </h1>
            <p className="text-muted-foreground">
              Manage your blog posts.
            </p>
          </div>
          <Link to="/admin/posts/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </Link>
        </div>

        <Card>
          <CardContent className="p-0">
            {posts.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-muted-foreground mb-4">No posts yet.</p>
                <Link to="/admin/posts/new">
                  <Button>Create your first post</Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {posts.map(post => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={post.coverImage}
                        alt=""
                        className="w-16 h-12 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground truncate">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {post.author} • {new Date(post.publishedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.isPublished
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {post.isPublished ? 'Published' : 'Draft'}
                      </span>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => togglePublish(post.id, post.isPublished)}
                        title={post.isPublished ? 'Unpublish' : 'Publish'}
                      >
                        {post.isPublished ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>

                      <Link to={`/admin/posts/${post.id}`}>
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete post?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete "{post.title}". This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(post.id, post.title)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}