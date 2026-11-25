
import { useState } from "react";
 function State(){
    const [age, setAge] = useState(21);
return(
    <div>
        <h1>My Age is {age}</h1>
        <button onClick={()=> setAge(age+1)}> Click to incrrace Age</button>
        <button onClick={()=> setAge(0)}>RESET AGE</button>  
    </div>
);
 }
 export default State;