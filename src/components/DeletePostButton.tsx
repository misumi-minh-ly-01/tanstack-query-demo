import { useMutation, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { deletePost } from '../api';
import type { Post } from '../types';
interface DeletePostButtonProps {
  postId: number;
}
function DeletePostButton({ postId }: DeletePostButtonProps) {
  const queryClient = useQueryClient();
  const mutation = useMutation<number, Error, number, { previousPosts?: InfiniteData<Post[]> | undefined}>({
    mutationFn: deletePost,
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ['posts'] });
      const previousPosts = queryClient.getQueryData<InfiniteData<Post[]>>(['posts']);
      queryClient.setQueryData<InfiniteData<Post[]>>(['posts'], (old) => {
        if (!old) return old;
        return {
          pageParams: old.pageParams,
          pages: old.pages.map((page) => page.filter((p) => p.id !== postId)),
        };
      });
      return { previousPosts };
    },
    onError: (_err, _postId, context) => {
      queryClient.setQueryData(['posts'], context?.previousPosts);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
  return (
    <button onClick={() => mutation.mutate(postId)} disabled={mutation.isPending}>
      Delete
    </button>
  );
}
export default DeletePostButton;