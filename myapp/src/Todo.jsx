import { useState } from "react";
function Todo()
{
    var [task,settask]=useState("");
    var [tasklist,settasklist]=useState([]);

    return(<>
        <div style={{width:"300px",margin:"auto",padding:"20px",border:"2px solid black",borderRadius:"10px"}} onSubmit={(e)=>e.preventDefault()}>
            <h1 style={{textAlign:"center"}}>TODO List</h1>
            Task: <input value={task} required type="text" onChange={(e)=>settask(e.target.value)}></input>
            <button onClick={addfun} style={{height:"40px",width:"40px",border:"2px solid grey",borderRadius:"50%",backgroundColor:"#f9f9f962",color:"darkgray",fontSize:"30px",fontWeight:"bold",textAlign:"center",margin:"10px"}}>+</button>
            {tasklist.map((t)=><>
                <h1>{t.name} <button onClick={()=>delfun(t.id)} style={{height:"35px",width:"35px",border:"2px solid grey",borderRadius:"50%",backgroundColor:"#840000",color:"white",fontSize:"20px",fontWeight:"bold",margin:"10px"}}>--</button></h1>
            </>)}

        </div>
    </>)
    function addfun(){
            if(task.trim()=="")
    {
        return
    }

        settasklist([...tasklist,{id:Date.now(),name:task}])
        settask("")
    }
    function delfun(i){
        settasklist(tasklist.filter((t)=>t.id!=i));
    }
}
export default Todo;