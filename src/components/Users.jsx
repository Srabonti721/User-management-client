import React, { use } from 'react';

const Users = ({userPromise}) => {
    const usersData = use(userPromise);
    console.log("user",usersData);

    const handleForm = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);
        
    }
    
    return (
        <div>
            <h2>user:{usersData.length}</h2>
            <form onSubmit={handleForm}>
                <input name='name' type="text" placeholder='your name' /> <br />
                <input name='email' type="email" placeholder='your email' /> <br />
                <input type="submit" value="Add user" />
            </form>
            {
                usersData.map(user=><h3 key={user.id}>{user.name} : {user.email}</h3>)
            }
        </div>
    );
};

export default Users;