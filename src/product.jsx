import { useDispatch, useSelector } from "react-redux"
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProduct }  from "./redux/productSlice"
function Product() {
    const dispatch=useDispatch()

    useEffect(()=>{
        dispatch(fetchProduct())
    },[]);
    const selector=useSelector((state)=>state.products.items)
    console.log(selector);
    const cartselector = useSelector((state) =>
        state.cart.items);

    return (
        // <div className="product-card">
        //     <img src="https://media.istockphoto.com/id/184370848/photo/modern-pc-mouse-from-above-on-white.jpg?s=612x612&w=0&k=20&c=akaNUET2qDPmKtUdwP23M08nqd0M8jdEar3p8IW7mYk=" alt="Product Image" className="product-img" />

        //     <h3 className="product-title">Mouse</h3>
        //     <p className="product-price">$29.99</p>
        //     <p className="product-description">user can experience hig quality by having this mouse.and get best performance when you utilize it's all feature.</p>
        //     <button onClick={()=>{dispatch(addItem(1))}} className="add-cart-btn">Add to Cart</button>

        //     <button onClick={()=>{dispatch(removeItem(1))}} className="add-cart-btn removeBtn">Remove Btn</button>
        // </div>

        <div className="grid">
            {
                selector.length && selector.map((item)=>(
                    <div key={item.id} className="carts">
                        <img src={item.thumbnail} />
                        <div className="content">
                            <div className="title">{item.title}</div>
                            <div className="brand">{item.brand}</div>
                            <div className="price">{item.price}</div>
                            <div className="rating">{item.rating}</div>
                            <div className="sku">{item.sku}</div>
                            {
                                cartselector.find((cartItem)=>(cartItem.id===item.id))?
                                // <button  className="add-cart-btn btn-remove">Added to cart</button>
                                <button onClick={()=>dispatch(removeItem(item))} className="add-cart-btn btn-remove">remove from cart</button>
                                :
                                <button onClick={()=>dispatch(addItem(item))} className="add-cart-btn">Add to cart</button>
                            }
                        </div>

                    </div>

                ))
            }

        </div>
    )
}
export default Product;
