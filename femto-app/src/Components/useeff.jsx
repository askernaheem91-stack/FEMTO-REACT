import UseEffect from "./UseEffect";

function Greeting(){
    const[name,setName] = useState("");
     UseEffect(()=> {
document.tittle = "hello" + name;
     },[name]);
}
return(
    <div>
        <input onChange={(e) => setName(e.target.value)}/>
        
    </div>
)
export default Greeeting;