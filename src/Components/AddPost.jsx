import { useState } from 'react';
import { useAddPostMutation } from '../features/api/apiSlice';

export default function AddPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [addPost] = useAddPostMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !body) return;
    await addPost({ title, body });
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Post title" 
        required 
      />
      <br />
      <textarea 
        value={body} 
        onChange={(e) => setBody(e.target.value)} 
        placeholder="Post body" 
        required 
      />
      <br />
      <button type="submit">Add Post</button>
    </form>
  );
}
