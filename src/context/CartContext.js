import { createContext, useEffect, useState } from "react";
import Phone from '../img/Phone.jpg';
import Laptop from '../img/Laptop.jpg';
import Shirt from '../img/Shirt.jpg';

export const CartContext = createContext();


const CartProvider = ({children})=>
{

    const products = [
  { id: 1, name: "Phone", price: 20000, prodImg: Phone, description : "This smartphone is designed for smooth everyday performance with a powerful processor, responsive interface, and a vibrant display that delivers clear visuals. Its reliable battery life supports long hours of usage, making it suitable for work, entertainment, and communication. With a sleek design and user-friendly experience, it is ideal for users who want speed, style, and practicality in one device." },
  { id: 2, name: "Laptop", price: 50000, prodImg : Laptop, description : "This high-performance laptop is built to handle work, study, and entertainment with ease. It features a fast processor, ample storage, and a sharp display that ensures smooth multitasking and productivity. Lightweight yet durable, it is perfect for coding, online classes, content creation, and everyday professional use. A dependable machine designed to keep up with modern demands." },
  { id: 3, name: "Shirt", price: 30000, prodImg : Shirt, description : "This shirt is crafted from high-quality fabric to provide lasting comfort and a stylish appearance. The breathable material ensures all-day wearability, while the clean design makes it suitable for both casual and semi-formal occasions. Easy to maintain and versatile to style, it is a reliable wardrobe essential for everyday use." },
];
    
    const [cart,setcart] = useState([]);

    const text = (description,length)=>
    {
        return description.length > length ? description.substring(0,length) + "..." : description;
    };

    const addToCart = (product)=>
    {
        setcart([...cart,product]);
        alert("Added to Cart")
    };

    const removeFromCart = (index)=>
    {
        let cart1 = [...cart];
        cart1.splice(index,1);
        setcart(cart1);
        alert("Successfully Removed!");
    };  

    useEffect(() =>
    {
        console.log("Cart Updated:", cart);
    },[cart]
);

return(
    <CartContext.Provider value ={{ cart, addToCart, removeFromCart, products
    , text }}>
        {children}
    </CartContext.Provider>
)
}

export default CartProvider;