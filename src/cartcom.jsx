import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom"
import { clearCart } from "./redux/slice";

function CartCom() {
    const cartSelector = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()
    const navigate = useNavigate();

    // Local quantity state (added)
    const [qty, setQty] = useState({});

    const handleQty = (id, value) => {
        setQty(prev => ({ ...prev, [id]: Number(value) }));
    };
    const handlePlaceOrder = () => {
        const ok = window.confirm("Should I receive the order?");
        if (ok) {
            alert("Order Placed Successfully!");
            localStorage.clear();
            dispatch(clearCart());     // clear cart
            navigate("/");            // go to home page
        }
    };

    return (
        <>
            <div className="grid">
                {
                    cartSelector.length > 0 ? cartSelector.map((item) => {

                        // If user hasn't selected qty → default = 1
                        const quantity = qty[item.id] || 1;

                        return (
                            <div key={item.id} className="carts">
                                <img src={item.thumbnail} />
                                <div className="content">
                                    <div className="title">{item.title}</div>
                                    <div className="brand">{item.brand}</div>

                                    {/* Multiply price */}
                                    <div className="price">{item.price * quantity}</div>

                                    <select
                                        className="slc"
                                        value={quantity}
                                        onChange={(e) => handleQty(item.id, e.target.value)}
                                    >
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                    </select>

                                   <button onClick={() => dispatch(removeItem(item))} className="add-cart-btn btn-remove">remove</button>
                                </div>
                            </div>
                        );
                    }) : null
                }
            </div>

            <div className="total">
                <h1 className="hh">
                    Total:
                    {
                        cartSelector.reduce(
                            (sum, item) => sum + item.price * (qty[item.id] || 1),
                            0
                        )
                    }
                </h1>
            </div>
            <button onClick={handlePlaceOrder} className="add-cart-btn">Place Order</button>
        </>
    )
}
export default CartCom;