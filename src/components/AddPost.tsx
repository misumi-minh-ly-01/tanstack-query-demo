import { useState } from 'react';
import { useMutation, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { createPost } from '../api';
import type { NewPost, Post } from '../types';
import type { FormEvent } from 'react';
function AddPost() {
  const [title, setTitle] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const queryClient = useQueryClient();
  const mutation = useMutation<Post, Error, NewPost>({
    mutationFn: createPost,
    onSuccess: (createdPost) => {
      queryClient.setQueryData<InfiniteData<Post[]>>(['posts'], (old) => {
        if (!old) {
          return { pages: [[createdPost]], pageParams: [1] };
        }
        const firstPage = old.pages[0] ?? [];
        const updatedFirstPage = [createdPost, ...firstPage].slice(0, 10);
        return {
          pageParams: old.pageParams,
          pages: [updatedFirstPage, ...old.pages.slice(1)],
        };
      });
      setTitle('');
      setBody('');
    },
  });
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate({ title, body, userId: 1 });
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Post</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Adding...' : 'Add Post'}
      </button>
      {mutation.error && <div>Error: {mutation.error.message}</div>}
    </form>
  );
}
export default AddPost;