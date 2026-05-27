function f1(t){
    console.log(t.target.value);
}
function f2(e){
    e.preventDefault();
    alert("Submit success");
}
function Eventsd(){
    return( <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "350px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#1e3c72",
            marginBottom: "25px",
          }}
        >
          Event Handling Demo
        </h1>

        <button
          onClick={() => alert("Button Clicked")}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "none",
            borderRadius: "10px",
            background: "#1e88e5",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Click Me
        </button>

        <button
          onDoubleClick={() =>
            alert("Button Double Clicked")
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "none",
            borderRadius: "10px",
            background: "#43a047",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Double Click Me
        </button>

        <input
          type="text"
          placeholder="Type something..."
          onChange={f1}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "15px",
            outline: "none",
          }}
        />

        <form onSubmit={f2}>
          <input
            type="submit"
            value="Submit Form"
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              background: "#f57c00",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
            }}
          />
        </form>
      </div>
    </div>)

}
export default Eventsd;