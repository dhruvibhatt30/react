import { useState } from "react"
function Formd()
{
    var [fname,setfname]=useState("")
    var [lname,setlname]=useState("")

    return(<>
        <form action="">
            First name: <input type="text" name="fname" onChange={f}/> <br/>
            Last name: <input type="text" name="lname" onChange={f1}/> <br/>

            <input type="submit"/>
        </form>
        <h1>First Name: {fname}</h1>
        <h1>Last Name: {lname}</h1>

    </>)
    function f(e){
        setfname(e.target.value)
    }
    function f1(e){
        setlname(e.target.value)
    }
}
export default Formd