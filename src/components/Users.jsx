import React, { use, useState } from 'react';

const Users = ({userPromise}) => {
    const usersData = use(userPromise);
    const [users, setUsers] = useState(usersData);
    // console.log("user",usersData);

    const handleForm = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const user = {name, email}
        console.log(user);
        fetch('http://localhost:3000/user',{
            method:"POST",
            headers:{
               "Content-Type": "application/json",
            },
            body:JSON.stringify(user)

        })
        .then(res=>res.json())
        .then(data=>{
            console.log('new users from server :',data); 
            const newUser = [...users];
            setUsers(newUser)
            e.target.reset()
        })
        
    }
    
    return (
        <div>
            <h2>user :{users.length}</h2>
            <form onSubmit={handleForm}>
                <input name='name' type="text" placeholder='your name' /> <br />
                <input name='email' type="email" placeholder='your email' /> <br />
                <input type="submit" value="Add user" />
            </form>
            {
                users.map(user=><h3 key={user.id}>{user.name} : {user.email} <button className='btn'>Delete</button></h3>)
            }
        </div>
    );
};

export default Users;