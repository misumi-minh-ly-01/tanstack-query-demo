import { useQuery } from '@tanstack/react-query';
import { fetchPostById } from '../api';
import type { Post } from '../types';
interface PostDetailsProps {
  postId: number | null;
}
function PostDetails({ postId }: PostDetailsProps) {
  const { data: post, error, isLoading } = useQuery<Post, Error>({
    queryKey: ['post', postId],
    queryFn: () => fetchPostById(postId!),
    enabled: !!postId,
  });
  if (!postId) return <div>Select a post to view details.</div>;
  if (isLoading) return <div>Loading post details...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <div>
      <h2>{post!.title}</h2>
      <p>{post!.body}</p>
    </div>
  );
}
export default PostDetails;