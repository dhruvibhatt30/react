import {useState} from "react"
function Randim()
{
    var [im,setim]=useState("m1.jpg");
    var images=["m1.jpg","m2.jfif","m3.jpeg","m4.jfif","p1.jfif","p2.webp","p3.webp","p4.jfif"]
    return(<>
        <div style={{textAlign:"center",border:"2px solid black",padding:"20px",borderRadius:"10px",width:"250px",margin:"auto"}}>
  <img src={im} height="200" width="200" style={{borderRadius:"10px"}}/><br/><br/>
  <button onClick={fun} style={{padding:"8px 15px",border:"none",background:"blue",color:"white",borderRadius:"5px"}}>
    Change Image
  </button>
</div>
    </>)
    function fun(){
        var i=Math.floor(Math.random()*images.length);
        setim(images[i])
    }
}
export default Randim