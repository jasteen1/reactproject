import { Link } from "react-router-dom";

function Header(){
    return(
         <>
    <div>
        <nav className="nav">
            <ul className="nav-list">
                <li><Link to = "/">Home</Link></li>
                <li><Link to ="/about">About</Link></li>
                <li><Link to ="/contact">Contact</Link></li>
            </ul>
        </nav>
    </div>
    </>
    );
}

export default Header;