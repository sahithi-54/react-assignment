import React, { useEffect, useState } from "react";
import { users } from "./mockData";
import  "./styles.css";
export default function Final() {
  const [data, setData] = useState([]);
  useEffect(() => {
    setData(users);
  }, []);
  return (
    <div className="container">
      <h1>User Details</h1>
      <div className="grid">
        {data.map((user) => (
          <div key={user.id} className="card">
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Country:</strong> {user.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}