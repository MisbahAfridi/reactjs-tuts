import React from "react";

function User(p){
    const data={name:"Misbah @ Afridi", email:"misbah@gmail.com"}
    return(
        <div>
            <h2>User Name </h2>
            <button onClick={()=>p.alert(data)}>click me</button>
        </div>
    )
}

export default User;

// export default class User  extends React.Component{
//     constructor()
//     {
//         console.warn("constructor");
//         super();
//         this.state={
//             email:"misbah@gmail.com"
//         }
//     }
//     componentDidMount(){
//         console.warn("didMount")
//     }
//     render()
//     {
//         console.warn("Render component", this.state.email)
//     console.log(this.props)
//         return(
//             <div style={{backgroundColor:'skyblue',margin:10}}> 
//             <h1>Render Component {this.state.email}</h1>
//             <button onClick={()=> this.setState({email:"afridi@123.com"})}>update email</button>
//             <h2>{this.props.email}</h2>
//             </div>
//         )
//     }
// }