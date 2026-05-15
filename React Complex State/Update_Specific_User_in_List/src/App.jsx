// import React, { useState } from "react";

// function App() {
//   const [users, setUsers] = useState([
//     { id: 1, name: "A" },
//     { id: 2, name: "B" }
//   ]);

//   function updateUser() {
//     const updatedUsers = users.map((user) => {
//       if (user.id === 2) {
//         return { ...user, name: "updated" }; // update only this user
//       }
//       return user; // keep others unchanged
//     });

//     setUsers(updatedUsers);
//   };

//   return (
//     <div>
//       <h2>User List</h2>

//       {users.map((user) => (
//         <p key={user.id}>
//           {user.id} - {user.name}
//         </p>
//       ))}

//       <button onClick={updateUser}>
//         Update User
//       </button>
//     </div>
//   );
// }

// export default App;

import React, { useState } from 'react';

function LiveInputPreview() {
  // 1. Initialize state to store the input value
  const [a, seta] = useState('');

  // 2. Handle change events to update the state
  const handleChange = (event) => {
    sata(event.target.value);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Live Input Preview</h1>

      {/* 3. Create the input field */}
      <input
        type="text"
        value={a}
        onChange={handleChange}
        placeholder="Type something..."
      />

      {/* 4. Display the stored state value below */}
      <p>You typed: {a}</p>
    </div>
  );
}

export default LiveInputPreview;