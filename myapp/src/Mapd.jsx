function Mapd()
{
const students = [
  { rollNo: 1, name: "Aarav", marks: 1 },
  { rollNo: 2, name: "Diya", marks: 18 },
  { rollNo: 3, name: "Krish", marks: 4 },
  { rollNo: 4, name: "Meera", marks: 20 },
  { rollNo: 5, name: "Vivaan", marks:5 },
  { rollNo: 6, name: "Anaya", marks: 22 },
  { rollNo: 7, name: "Rohan", marks: 7 },
  { rollNo: 8, name: "Ishita", marks: 25 },
  { rollNo: 9, name: "Kabir", marks: 9 },
  { rollNo: 10, name: "Sneha", marks: 23 }
]
var st=students.filter((s)=>(s.marks>9))
return(<>
{students.map((s)=>
    
        <h1 key={s.rollNo}>{s.name}</h1>
    
)}


<h1>Passed Students</h1>
<h1>{JSON.stringify(st)}</h1>

<h1>Marks with Bonus</h1>
{students.filter((s)=>(s.marks>=9)).map((s)=>
<>
    <h3 key={s.rollNo+1}>Name:{s.name}</h3>
    <h3 key={s.rollNo+2}>Marks with bonus:{s.marks+2}</h3><br/>
</>
)}
</>)


}
export default Mapd;