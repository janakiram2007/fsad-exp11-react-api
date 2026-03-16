import React, { useState, useEffect } from "react";

function UserList() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Users From API</h2>

      {users.map(user => (
        <div key={user.id}>
          {user.name} | {user.email} | {user.phone}
        </div>
      ))}

    </div>
  );
}

export default UserList;