import React from "react";

class Teacher extends React.Component {
    componentWillUnmount()
    {
        console.log("componentWillUnmount")
    }
    render() {

    return(
        <div className="App">
            <h1>Teacher Component</h1>
        </div>
        )
    }
}

export default Teacher;