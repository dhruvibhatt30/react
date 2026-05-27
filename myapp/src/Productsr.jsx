function Productsr(props){
     return (
    <div
      style={{
        border: "1px solid black",
        width: "250px",
        padding: "10px",
        margin: "10px",
        textAlign:"center",
        justifyContent:"center"
      }}
    >
      <img src={props.image} height="200" width="200" />

      <h2>{props.name}</h2>

      <h3>{props.price}</h3>
    </div>
  )

}
export default Productsr
