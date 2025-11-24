import { useState } from "react";
import  UsersPage from "./UsersPage.jsx";
import  UsersPost from "./UsersPost.jsx";

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      {!selectedUser ? (
        <UsersPage onSelectUser={setSelectedUser} />
      ) : (
        <UsersPost user={selectedUser} onBack={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
