import Productsr from "./Productsr"
function Productss()
{
 return (
    <>
      <h1 style={{textAlign:"center"}}>Product List</h1>
<div style={{display:"flex",textAlign:"center",justifyContent:"center"}}>
      <Productsr
        name="Shampoo"
        image="p1.jfif"
        price="₹80"
      />

      <Productsr
        name="Watch"
        image="p2.webp"
        price="₹4500"
      />

      <Productsr
        name="bag"
        image="p3.webp"
        price="₹33000"
      />

      <Productsr
        name="Phone"
        image="p4.jfif"
        price="₹2,35,000"
      />
      </div>
    </>)
}
export default Productss;