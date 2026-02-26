import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
    email: string;
    phone: string;
    geo: {
      lat: string;
      lng: string;
    };
}

function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []); // runs once when component mounts

  return (
    <div>
      <h2>Users</h2>
      {users.map((user) => (
        <p key={user.id}>
              {user.name} – {user.email} – {user.phone} 
        </p>
      ))}
    </div>
  );
}

export default Users;
