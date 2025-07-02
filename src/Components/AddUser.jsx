import { useState } from 'react';
import { useAddUserMutation } from '../features/api/apiSlice';

export default function AddPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [addUser] = useAddUserMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !body) return;
    await addUser({ title, body });
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="User title" 
        required 
      />
      <br />
      <textarea 
        value={body} 
        onChange={(e) => setBody(e.target.value)} 
        placeholder="User body" 
        required 
      />
      <br />
      <button type="submit">Add User</button>
    </form>
  );
}
