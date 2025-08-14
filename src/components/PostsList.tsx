import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { fetchPosts } from '../api';
import { useEffect } from 'react';
import type { Post } from '../types';
import DeletePostButton from './DeletePostButton';
interface PostsListProps {
  onSelectPost: (postId: number) => void;
}
function PostsList({ onSelectPost }: PostsListProps) {
  const queryClient = useQueryClient();
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
  });
  useEffect(() => {
    if (hasNextPage) {
      const nextPage = data?.pages.length ? data.pages.length + 1 : 1;
      queryClient.prefetchInfiniteQuery({
        queryKey: ['posts'],
        queryFn: ({ pageParam = nextPage }) => fetchPosts(pageParam as number),
        initialPageParam: 1,
      });
    }
  }, [hasNextPage, data, queryClient]);
  if (isLoading) return <div>Loading posts...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <div>
      <h2>Posts List</h2>
      {data?.pages.map((group, pageIndex) => (
        <div key={pageIndex}>
          {group.map((post: Post) => (
            <div
              key={post.id}
              onClick={() => onSelectPost(post.id)}
              style={{ cursor: 'pointer', marginBottom: '10px' }}
            >
              <h3>{post.title}</h3>
              <p>{post.body.slice(0, 100)}...</p>
              <DeletePostButton postId={post.id} />
            </div>
          ))}
        </div>
      ))}
      <button onClick={() => fetchNextPage()} disabled={!hasNextPage || isFetching}>
        {isFetching ? 'Loading more...' : 'Load More'}
      </button>
    </div>
  );
}
export default PostsList;