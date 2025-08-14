import axios from 'axios';
import type { Post, NewPost } from './types';
const API_BASE = 'https://jsonplaceholder.typicode.com';
export const fetchPosts = async (pageParam: number = 1): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>(`${API_BASE}/posts?_page=${pageParam}&_limit=10`);
  return data;
};
export const fetchPostById = async (postId: number): Promise<Post> => {
  const { data } = await axios.get<Post>(`${API_BASE}/posts/${postId}`);
  return data;
};
export const createPost = async (newPost: NewPost): Promise<Post> => {
  const { data } = await axios.post<Post>(`${API_BASE}/posts`, newPost);
  return data;
};
export const deletePost = async (postId: number): Promise<number> => {
  await axios.delete(`${API_BASE}/posts/${postId}`);
  return postId;
};