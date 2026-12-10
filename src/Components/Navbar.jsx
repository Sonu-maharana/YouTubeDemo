
// import "./main.css"/

import { useState } from "react";
import { BsCart4 } from "react-icons/bs";


let Navbar = ({ cart, setCart }) => {

    const [showCart, setShowCart] = useState(false);

    let totalPrice = cart.reduce((total, value) => (total += value.price), 0).toFixed(2);

    const removeFromCart = (indexToRemove) => {
        setCart(cart.filter((_, index) => index !== indexToRemove));
    }

    return (
        <>
            <nav className="anime-navbar">
                <div className="anime-logo">
                    <h1>MY<span>SHOP</span></h1>
                </div>

                <ul className="anime-link">
                    <li><a href="">Home</a></li>
                    <li><a href="">Fashion</a></li>
                    <li><a href="">Grocery</a></li>
                    <li><a href="">Electronic</a></li>
                    <li><a href="">All Category</a></li>
                </ul>

                <div className="anime-action">
                    <input type="text" name="" id="" placeholder="Search products" />
                    <button className="login-btn">Login</button>
                </div>
                <h1 className="cart" onClick={() => setShowCart(true)}><BsCart4 /><sup>{cart.length}</sup></h1>
                {/* <span>Total price: { cart.reduce((total, value)=>(total+=value.price),0).toFixed(2)}</span> */}
            </nav>

            {showCart && (
                <div className="cart-overlay" onClick={() => setShowCart(false)}>
                    <div className="cart-drewer" onClick={(e) => e.stopPropagation()}>
                        <div className="cart-header">
                            <h2>Your Cart : {cart.length}</h2>
                            <button className="cart-btn" onClick={() => setShowCart(false)}>
                                ✕
                            </button>
                        </div>
                        <div className="cart-body">
                            {cart.length === 0 ? (<p>Your cart is empty.</p>)
                                :
                                (cart.map((item, index) => {
                                    return (
                                        <div className="cart-item" key={index}>
                                            <img src={item.image} alt="cart-img" />
                                            <div className="cart-item-details">
                                                <h4>{item.title}</h4>
                                                <p>Price: {item.price} Rs</p>
                                            </div>
                                            {setCart && (
                                                <button className="remove-btn" onClick={() => removeFromCart(index)}>
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    )
                                }))}
                        </div>
                        <div className="cart-footer">
                            <h3>Total Price: {totalPrice}</h3>
                            <button className="buy-btn">Proceed to Buy</button>
                        </div>
                    </div>

                </div>
            )}

        </>
    )
}


export default Navbar;