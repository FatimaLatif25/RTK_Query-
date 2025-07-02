import { useGetPostQuery, useDeletePostMutation } from '../features/api/apiSlice';

export default function PostsList() {
  const { data: posts, isLoading, isError } = useGetPostQuery();
  const [deletePost] = useDeletePostMutation();

  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p>Error fetching posts</p>;

  return (
    <div>
      <h2>Posts</h2>
      {posts?.map(post => (
        <div key={post.id} style={{ border: '1px solid gray', margin: 10, padding: 10 }}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
          <button onClick={() => deletePost(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
