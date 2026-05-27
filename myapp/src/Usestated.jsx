import {useState} from 'react';
function Usestated()
{
    var [count,setcount]=useState(0)
    return(<>
        <h1>{count}</h1>
        
        <button onClick={()=>setcount(++count)}>Increment</button>
    </>)
}
export default Usestated;