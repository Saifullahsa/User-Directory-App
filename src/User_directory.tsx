import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface User {
  id: number;
  name: string;
  email: string;
}

function User_directory() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message);
      }
      finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='bg-black text-white italic min-h-screen'>
      <div>
        <center>
          <h1 className='mx-28 rounded-2xl shadow-2xl text-white text-center text-2xl font-bold py-4 bg-gradient-to-r from-pink-600 to-purple-700 '>
            <b>User Directory</b>
          </h1>
        </center>
      </div>

      <div className='flex items-center p-5'>
        <input
          type="text"
          placeholder='Search User Name or Email'
          className='rounded-lg shadow-lg bg-gray-700 text-white w-1/3 p-2 mt-3 ml-[34%]'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap justify-center">
      {loading ? (
        <p className="text-blue-500 text-xl font-bold mt-8">Loading...</p>
      ) : error ? (
          <p className="text-red-500 text-xl font-bold mt-8"> {error}</p> 
        ) : filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <Link key={user.id} to={`/user/${user.id}`}>
              <div className="p-4 m-2 bg-pink-600 rounded-lg shadow-lg hover:bg-pink-700 cursor-pointer w-60 text-center">
                <p className="text-white">ID : {user.id}</p>
                <h2 className="text-white">{user.name}</h2>
                <p className="text-yellow-300">{user.email}</p>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-white text-lg mt-8">No users found</p>
        )}
      </div>
    </div>
  );
}

export default User_directory;
