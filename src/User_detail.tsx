import React from 'react'
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {Link} from 'react-router-dom';

interface User
 { id: number;
   name: string;
    email: string 
    username: string;
    address: {
      street: string;
      suite: string;
      city: string;
      zipcode: number;
    };
    
  }

function Userdetail() {
  const [user, setUser] = useState<User | null>(null);
  const { id } = useParams<{ id: string }>();
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
 async function fetchUser() {
  try {
  const userId = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  if (!userId.ok) {
    throw new Error(`HTTP error! Status: ${userId.status}`);
  }
  const data = await userId.json();
  setUser(data);
}
  catch (err: any) {
    setError(err.message );
  }
 }
 fetchUser();
}, [id]);


  return (
    <div>
      <div className='bg-black text-white italic min-h-screen p-5'>
        <center>
          <h1 className='text-2xl font-bold mb-4'>User Detail</h1>
          {error ? (
            <p className="text-red-500 text-xl font-bold mt-8"> {error}</p>
          ) :
          user ? (
            <div className='bg-gradient-to-r from-pink-600 to-purple-700 rounded-lg shadow-lg p-5 mx-32'>
              
      <div className='flex justify-between'>
        <Link to="/" className='text-white bg-blue-600 rounded-lg shadow-lg p-2 hover:bg-blue-700'>Back to User Directory</Link>
      </div>
              <table className="mt-4">
  <tbody>
    <tr>
      <td className="border border-white px-4 py-2">ID</td>
      <td className="border border-white px-4 py-2">{user.id}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2 text-yellow-300">Name</td>
      <td className="border border-white px-4 py-2 text-yellow-300">{user.name}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2">Username</td>
      <td className="border border-white px-4 py-2">{user.username}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2 text-yellow-300">Email</td>
      <td className="border border-white px-4 py-2 text-yellow-300">{user.email}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2">Street</td>
      <td className="border border-white px-4 py-2">{user.address.street}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2 text-yellow-300">Suite</td>
      <td className="border border-white px-4 py-2 text-yellow-300">{user.address.suite}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2">City</td>
      <td className="border border-white px-4 py-2">{user.address.city}</td>
    </tr>
    <tr>
      <td className="border border-white px-4 py-2 text-yellow-300">Zipcode</td>
      <td className="border border-white px-4 py-2 text-yellow-300">{user.address.zipcode}</td>
    </tr>
  </tbody>
</table>

            </div>
          ) : (
            <p>Loading...</p>
          )}
        </center>
      </div>
      </div>
  )
}

export default Userdetail