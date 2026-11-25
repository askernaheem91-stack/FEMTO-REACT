import React from "react";
function Mapping(){
    const Names = [" Naheem","mukesh","inayath"]

    return(
<div>
    <h1>employee details</h1>
    {
        Names.map((Names)=> (<h2>{Names}</h2>))    }
</div>
    );
}
export default Mapping;