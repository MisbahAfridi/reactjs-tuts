import logo from './logo.svg';
import React,{useState, useEffect, Fragment} from 'react';
import './App.css';
import Student from './Student';
import User from './User';
import Profile from './Profile';
import Login from './Login';
import Users from './Users';
import Member from './Member';
import Teacher from './Teacher';
import {Button,Table} from 'react-bootstrap'
import Cols from './Cols';

function App(){
  // let data ="Misbah Afridi"
  // const students=['Afridi','Misbah','Saad','Zaid']
  // const students = [{id:1,name:'misbah',email:'afidi@gmail.com',phoneNo:'03'},
  //   {id:2,name:'afridi',email:'afridi@gmail.com',phoneNo:'0339'},
  //   {id:3,name:'saad',email:'afr@gmail.com',phoneNo:'032'},
  //   {id:4,name:'zaid',email:'afri@gmail.com',phoneNo:'039'}
  // ]

  // students.map((key)=>{
  //   console.warn(key)
  // })
  // for(let i=0; i<students.length; i++){
  //   console.warn("for loop ", students[i])
  // }
  // const [data,setData]=useState(10)
  // const [count,setCount]=useState(100)

  //   useEffect(()=>{
  //   console.warn("called with data set")
  // },[count])
function parentAlert(data){
  console.log(data)
  alert(data.name, data.email);
}
  return(
    <div className='App'> 
    <h1>Lifting State up</h1>
    <User alert={parentAlert}/>
    {/* <h1>List with bootstrap table</h1>
    <table>
      <tbody>
        <tr>
          <Cols />
        </tr>
      </tbody>
    </table> */}
    {
  //   students.map((item,i) =>
  //   <Users data={item}/>
  // )
    /* <Table striped variant='dark'>
      <thead>
      <tr >
        <td>id</td>
        <td>Name</td>
        <td>Email</td>
        <td>Phone No</td>
      </tr>
      </thead>
    {
    students.map((data,i)=>
      <tbody>
      <tr key={i}>
        <td>{data.id}</td>
        <td>{data.name}</td>
        <td>{data.email}</td>
        <td>{data.phoneNo}</td>
      </tr>
      </tbody>
    )
    }
    </Table> */}
    
    </div>
  )
}

// class App extends React.Component {
// constructor()
// {
//   super();
//   // console.warn("constructor")
//   this.state={
//     show:true
//   }
// }
// shouldComponentUpdate(){
//   console.warn("shouldComponentUpdate",this.state.count)
//   if(this.state.count > 5 && this.state.count < 10)
//   return true;
// }
// componentDidUpdate(preProps,preState,snapshot)
// {
//   console.warn("componentDidUpdate",snapshot)
//   if(this.state.count < 10)
//   this.setState({count:this.state.count+1})
// }
// render(){

//   return(
//     <div className='App'>
//       {
//       this.state.show ? <Teacher /> : <h1>Child component remove</h1>
//       }
//       <button onClick={()=>this.setState({show:!this.state.show})}>Toggle Child Component</button>
//     </div>
//   )
// }
// }

// function App(){
//   const [name,setName] = useState("Misbah Afd");
//   const [tnc,setTnc] = useState(false);
//   const [interest,setInterest]=useState(""); 
//   function getFormData(e)
//   {
//     console.warn(name,tnc,interest)
//       e.preventDefault()
//   }
//   function getData()
//   {
//     alert("hello from app")
//   }
//   const [status,setStatus] = React.useState(true);
//   return(
//     <div className="App">
//       <User />
//       <Users data={getData}/>
//       <div>
        
//       <Member data={getData}/>
//       </div>
//       <Login />
//       <Profile />
//       <h1> Handle Form in React</h1>
//       <form onSubmit={getFormData}>
//         <input type='text' placeholder='enter name' onChange={(e)=>setName(e.target.value)} /> <br /> <br />
//         <select onChange={(e)=>setInterest(e.target.value)}>
//           <option>Select Option</option>
//           <option>Marvel</option>
//           <option>DC</option>
//         </select><br /> <br />
//         <input type='checkbox' onChange={(e)=>setTnc(e.target.checked)}/> <span>Accept Terms and Conditions </span>
//         <br /> <br />
//         <button type='submit'>Submit</button>
//         <button type='submit'>Submit</button>
//       </form>
//       {
//         status? <h1>Hello World!</h1> : null
//       }
//       {
//         // <button onClick={()=> setStatus(false)}>Hide</button>
//         // <button onClick={()=> setStatus(true)}>Show</button>
//       }
//       <button onClick={()=> setStatus(!status)}>Toggle</button>
//     </div>
//   )
// }

// class App extends React.Component {
// constructor()
// {
//   super();
//   this.state={
//     name:"Afridi123"
//   }
// }
// render(){
//   // const [name,setName]=useState("Misbah")
//   return (
//     <div className="App">
//       <h1>props</h1>
//        <User name={this.state.name} email="afridi@gmail.com"/>
//       <button onClick={()=> this.setState({name:"Misbahafridi"})}>update name</button>
//     </div>
//     // <div className="App">
//     //   <h1>Props in React :)</h1>
//     //   <Student name={name} email="misbah@gmail.com" other={{address:"islamabad",phoneno:"302939"}}/>
//     //   <Student name={"Afridi"} email="afridi@gmail.com" other={{address:"kohat",phoneno:"23265"}}/>
    
//     //         <button onClick={()=>{setName("Afridi")}}>Update Name</button>
//     // </div>
//   );
// }
// }

export default App;
