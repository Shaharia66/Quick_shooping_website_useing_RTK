import { useSelector } from "react-redux";
import { Link } from "react-router";

function Cart() {
    const cartselector = useSelector((state) =>
        state.cart.items);
    console.log(cartselector.length)
    return (
        <div className="cart">
            <Link to="/cart">
            <img src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png" alt="cart" />
            <span className="cart-count">{cartselector.length?cartselector.length:0}</span>
            </Link>
        </div>
    )
}
export default Cart;
