import { Link } from "react-router-dom";
import Cart from "./addtocart";
function Header() {
    return (
        <div>
            <header >
                <div className="logo">MyShop</div>

                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><a href="#">Shop</a></li>
                        <li><a href="#">About</a></li>
                    </ul>
                </nav>
                <Cart/>
            </header>
        </div>
    )
}

export default Header;