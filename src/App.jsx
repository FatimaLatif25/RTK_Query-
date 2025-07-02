
import AddPost from './Components/PostsList';
import PostsList from './Components/AddPost'
import AddUser from './Components/AddUser'
import UserList from './Components/UserList'

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>RTK Query Posts Practice</h1>
      <AddPost />
      <PostsList />
       <h1>RTK Query Users Practice</h1>
        <AddUser />
        <UserList />
    </div>
  );
}
