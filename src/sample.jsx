// can be used for admin portal or cart page-  to show details of product.

import React, { useEffect, useState } from 'react';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Hardcoded Data (Simulating API Response)
    const dummyUsers = [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
      { id: 3, name: 'Alice Johnson' },
    ];

    // Simulating network delay
    setTimeout(() => {
      setUsers(dummyUsers);
    }, 1000);
  }, []);

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map(user => (<li key={user.id}>{user.name}</li>))}
      </ul>
    </div>
  );
}

export default Users;
