import { useState } from 'react';
import PostsList from './components/PostsList';
import PostDetails from './components/PostDetails';
import AddPost from './components/AddPost';

function App() {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  return (
    <div className="App">
      <h1>TanStack Query Demo: Blog Posts</h1>
      <AddPost />
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          <PostsList onSelectPost={setSelectedPostId} />
        </div>
        <div style={{ flex: 1 }}>
          <PostDetails postId={selectedPostId} />
        </div>
      </div>
    </div>
  );
}

export default App;