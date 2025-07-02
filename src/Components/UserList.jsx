import { useGetUserQuery, useDeleteUserMutation } from '../features/api/apiSlice';

export default function PostsList() {
  const { data: users, isLoading, isError } = useGetUserQuery();
  const [deleteUser] = useDeleteUserMutation();

  if (isLoading) return <p>Loading users...</p>;
  if (isError) return <p>Error fetching users</p>;

  return (
    <div>
      <h2>Users</h2>
      {users?.map(user => (
        <div key={user.id} style={{ border: '1px solid gray', margin: 10, padding: 10 }}>
          <h4>{user.title}</h4>
          <p>{user.body}</p>
          <button onClick={() => deleteUser(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
