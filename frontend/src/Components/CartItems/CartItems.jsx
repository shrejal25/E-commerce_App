import React, { useContext, useEffect, useState } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/Frontend_Assets/cart_cross_icon.png' 
import {jwtDecode} from "jwt-decode"
import axios from "axios"
const CartItems = () => {
    const {getTotalCartAmount,all_product,cartItems,removeFromCart}= useContext(ShopContext);
    const [userID,setUserID] = useState()
  useEffect(()=>{
    const token = localStorage.getItem("auth-token")
    const decoded = jwtDecode(token);
    setUserID(decoded.user.email)
    console.log("useroid",decoded.user.email)
  })
  const sendemail = ()=>{
     try{
        const res = axios.post(`http://localhost:4000/sendemail/${userID}`)
     }
     catch(e){
        console.log(e)
     }
  }
  return (
    <div className='cartitems'>
        <div className="cartitems_format_main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <hr/>
        {all_product.map((e)=>{
            if(cartItems[e.id]>0)
            {
                return <div>
                <div className="cartitems_format cartitems_format_main">
                    <img src={e.image} alt="" className='carticon_product_icon'/>
                    <p>{e.name}</p>
                    <p>${e.new_price}</p>
                    <button className='cartitems_quantity'>{cartItems[e.id]}</button>
                    <p>${e.new_price*cartItems[e.id]}</p>
                    <img className='cartitems_remove_icon' src={remove_icon} onClick={()=>{removeFromCart(e.id)}} alt="" />
                </div>
                <hr/>
            </div> 
            }
            return null;
        })}
        <div className='cartitems_down'>
             <div className="cartitems_total">
                <h1>Cart Totals</h1>
                <div>
                    <div className="cartitems_total_item">
                        <p>Subtotal</p>
                        <p>${getTotalCartAmount()}</p>
                    </div>
                    <hr/>
                    <div className="cartitems_total_item">
                        <p>Shipping Fee</p>
                        <p>Free</p>
                    </div>
                    <hr/>
                    <div className="cartitems_total_item">
                        <h3>Total</h3>
                        <h3>${getTotalCartAmount()}</h3>
                    </div>
                </div>
                <button onClick={sendemail}>PROCEED TO CHECKOUT</button>
             </div>
             <div className="cartitems_promocode">
                <p>If you have a promo code, Enter it here</p>
                <div className="cartitems_promobox">
                    <input type="text" placeholder='Promocode' name="" id="" />
                    <button>Submit</button>
                </div>
             </div>
        </div>
    </div>
  )
}

export default CartItems
