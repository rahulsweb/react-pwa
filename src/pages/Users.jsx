import React, { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [offline, setOffline] = useState(!navigator.onLine);
const [visible, setVisible] = useState(8);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
        localStorage.setItem("users", JSON.stringify(data));
      } catch (error) {
        const cached = localStorage.getItem("users");
        if (cached) setUsers(JSON.parse(cached));
      }
    };

    fetchUsers();

    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="pt-20 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Users</h1>
      {offline && <p className="text-red-500 mb-3">Offline mode — showing cached users</p>}
      <ul className="bg-white shadow-md rounded-lg w-full             
sm:w-1/2          
md:w-1/3          
lg:w-1/4  divide-y">
        
        {users.length ? (
          users.slice(0, visible).map((user) => (
            <li key={user.id} className="p-3 hover:bg-gray-100">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </li>
          ))
        ) : (
          <p className="p-4 text-gray-500 text-center">No users available</p>
        )}
      </ul>
    </div>
  );
}
