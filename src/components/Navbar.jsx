import {Link} from "react-router-dom";

function Navbar(){

    return(
        <>
        <nav style={{display: "flex", justifyContent: "center", alignItems: "center", gap: "20px"}}>
            <Link  to = "/">Home</Link>
            <Link to = "/About">About</Link>
            <Link to = "/ContactUs">Contact Us</Link>
            <Link to = "/SignIn">Sign in</Link>
            <button>Sign Up</button>
        </nav>

        </>
    )
}

export default Navbar;