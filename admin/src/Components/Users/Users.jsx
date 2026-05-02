import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
const Users = () => {
    const [allUsers,setAllUsers] = useState([])

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get("http://localhost:4000/allusers");
                setAllUsers(res.data);
                console.log(res.data);
            } catch (er) {
                console.log(er);
            }
        };
        fetchUsers();
    }, []); // <- Adding an empty dependency array
    
    console.log("Hi")
  return (
    <div className='container'>
        <table className='table table-striped'>
            <thead>
                <tr>
                    <th className='text-bg-dark'>SN</th>
                    <th className='text-bg-dark'>Name</th>
                    <th className='text-bg-dark'>Email</th>
                    <th className='text-bg-dark'>User's Registered date</th>
                </tr>
            </thead>
            <tbody>
            {allUsers.map((u,i)=>(
            <tr>
                <td>{i+1}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.date.slice(0,10)}</td>
            </tr>
        ))}
            </tbody>
        </table>
    </div>
  )
}

export default Users