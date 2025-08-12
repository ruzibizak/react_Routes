import { useEffect, useState } from "react";
import './flip.css';

// type User = {
//   id: number;
//   name: string;
//   phone: string;
//   email: string;
// };

const Flip = () => {
  const [user, setuser] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setuser(data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">User data:</h1>
      <div className="grid grid-cols-4 gap-6">
        {user?.map((user) => (
          <div key={user.id} className="card-container">
            <div className="card">
              <div className="card-front h-100 bg-blue-100">
                <h2 className="text-xl font-semibold mb-2 ">{user.name}</h2>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
              </div><br/>
              <div className="card-back bg-green-300">
                <p>Contact Info</p>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Flip;
