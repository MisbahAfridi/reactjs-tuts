import React,{useState} from "react";

function Login(){
    const [user,setUser]=useState('');
    const [password,setPasswrod]=useState('');
    const [userErr,setUserErr]=useState(false);
    const [passErr,setPassErr]=useState(false);
    function loginHandle(e)
    {
        if(user.length<3 || password.length<3)
        {
            alert("type correct values")
        }
        else
        {
            alert("All good :)")
        }
        e.preventDefault()
    }
    function userHandler(e){
        let noway = e.target.value
        if(noway.length<3){
            setUserErr(true)
        }
        else{
            
            setUserErr(false)
        }
        setUser(noway)
    }
    function passHandler(e){
        let noway = e.target.value
        if(noway.length<3){
            setPassErr(true)
        }
        else{
            
            setPassErr(false)
        }
        setPasswrod(noway)
    }
    return(
        <div>
            <h1>Login</h1>
           <form onSubmit={loginHandle}>
             <input type="text" placeholder="Enter User Name" onChange={userHandler}/>{userErr?<span>User Not Valid</span>:""}
             
                <br /> <br />
            <input type="password" placeholder="Enter User Password" onChange={passHandler}/>{passErr?<span>Password Not Valid</span>:""}
            <br /> <br />
            <button type="submit">Login</button>
           </form>
        </div>
    )
}

export default Login