import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import NoPage from "./NoPage";
import Productss from "./Productss";
function Routed(){
    return(<>
        <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/product">Products</Link> |{" "}
          <Link to="/contact">Contact</Link> 
        </nav>
        <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
            <Route path="/product" element={<Productss/>} />
          {/* Invalid route */}
          <Route path="*" element={<NoPage />} />
        </Routes>
        </BrowserRouter>
    </>)
}
export default Routed;