function Student(Props)
{
    return(
        <div style={{backgroundColor:"skyblue",margin:10}}>
            <h1>Hello {Props.name}</h1>
            <h2>Email: {Props.email}</h2>
            <h2>Address: {Props.other.address}</h2>
        </div>
    )

}

export default Student