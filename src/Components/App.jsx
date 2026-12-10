import Footer from "./Footer";
import Navbar from "./Navbar";
import Products from "./Products"
import { useState } from "react";


let App = () => {

    let [cart, setCart] = useState([]);
    console.log(cart);

    let updateCart = (data) => {
        setCart(cart.filter((iteam) => iteam.id !== data.id));
        setCart([...cart, data]);
    }

    return (
        <>
            <Navbar cart={cart} setCart={setCart} />
            <Products updateCart={updateCart} />
            <Footer />
        </>
    )
}

export default App;