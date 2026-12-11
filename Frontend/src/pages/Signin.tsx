import React, { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios";

const signin = () => {
  const [email,setname] = useState('')
  const [password,setpassword] = useState('')

  const handleclk=async()=>{
    await 
  }
    return <>
    
<div>
  <p>Email</p>
<input type="email" value={email} onChange={(e=>e.target.value)} />
  
  </div>    
  <div>
    <p>
      Password
    </p>
    <input type="password" value={password} onChange={e=>e.target.value} />
  </div>
    
    <div> <button onClick={handleclk}>Signin</button></div>
    </>;
};

export default signin;
