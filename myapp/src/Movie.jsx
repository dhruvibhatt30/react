import Movieu from "./Movieu.jsx"
function Movie(){
    var movies=[{mname:"Wish",img:"m1.jpg"},{mname:"raya",img:"m2.jfif"},
        {mname:"Strange World",img:"m3.jpeg"},{mname:"nutcracker",img:"m4.jfif"}
    ];
    return(<Movieu m={movies}></Movieu>)
}
export default Movie