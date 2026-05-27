import Propsd1 from "./Propsd1";
function Propsd()
{
    var details={gender:"female",age:33,nationality:"Indian"}
    return(<>
     <Propsd1 fname="Dhruvi" lname="Bhatt" det={details} />
     <Propsd1 fname="Dhruvi" lname="Vyas" det={details} />

    </>)
   
}
export default Propsd;
