import Greeting1 from "./Greeting1";



function Greetings({name}){
   
    return (
        <>
        {/* <div><h1>hello {name}</h1>
        <p>founded {founded}</p>
        </div> */}

        <Greeting1 name={name}/>
        </>
    )
}
export default Greetings;
