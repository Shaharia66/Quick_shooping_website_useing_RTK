import Header from "./header"
import './App.css'
import Product from "./product"
import { useDispatch } from "react-redux"
import { clearAllItem } from "./redux/slice";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import CartCom from "./cartcom";



function App() {
  const dispatch= useDispatch();
  return (
    <>
    <div>
    <h1>Redux ToolKit.</h1>
    <button onClick={()=>dispatch(clearAllItem())} className="add-cart-btn removeBtn">Clear</button>
    </div>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<Product />} />
      <Route path="/cart" element={<CartCom/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App