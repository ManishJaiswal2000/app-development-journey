import React, { use } from "react";

function Liist() {
  const users = [
    {id:1, name:"Manish", age:25},
    {id:2, name:"Brijesh", age:23}
  ];

  return (
    <div>
      <ul>
        {users.map((user) => (<li key={user.id}>{user.name} {user.age}</li>))}
      </ul>
    </div>
  );
}

export default Liist;
