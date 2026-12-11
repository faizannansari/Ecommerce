import React,{useState,useContext} from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { clearCart } from "../redux/cartSlice";


const Checkout = () => {
  const { user } = useContext(AuthContext);
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [address, setAddress] = useState({
       fullName: "",
        street: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
    });
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const handlePayment = async () => {
    try {
        const orderRes=await fetch("/api/payments/order", 
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'},
                    body:JSON.stringify({amount:totalPrice})
                });
                const orderDate=await orderRes.json();
                if(!orderRes.ok){

                    //razorpay unconfiguered exception handler
                    const fallback=window.confirm("Razorpay keys unconfigured on backend.use student bypass Mode to place test order?");
                   if(fallback){
                    return bypassPayment();
                   }else{
                    return alert("payment failed to initialize");

                   }
                }
                const option={
                 key:orderDate.key || 'rzp_test_dummykey123',
                 amount:orderDate.amount,
                 currency:orderDate.currency,
                 name:'ShopNest',
                 description:'Test Transaction',
                 order_id:orderDate.id,
                 handler: async function (response){
                    const VerifyRes=await fetch("/api/payments/verify",{
                        method:'POST',
                        headers:{
                            'Content-Type':'application/json'},
                        body:JSON.stringify(response)

                 });
                 if(VerifyRes.ok){
                    const saveOrderRes=await fetch("/api/orders",{
                        method:'POST',
                        headers:{
                            'Content-Type':'application/json',
                            Authorization:`Bearer ${user.token}`
                        },
                        body:JSON.stringify({
                            items:cartItems.map((item) => ({
                                productId:item._id || item.productid || item.id,
                                qty:item.qty,
                                price:item.price,
                            })),
                            totalAmount:totalPrice,
                            address,
                            paymentId:response.razorpay_payment_id,
                        })
                       
                    });
                    if(saveOrderRes.ok){
                        dispatch(clearCart());
                        navigate("/order-success");
                    }else{
                        alert("Failed to save order");
                    }
                }else{
                    alert("Payment verification failed");
                }
    },
    prefill:{
        name:address.fullName,
        email:user?.email,
        contact:"9999999999"
    },
    theme:{
        color:"#f97316"
    }
};
const rzp=new window.Razorpay(option);
rzp.open();
 } catch(error) {
    console.error(error);

    }
        

        };
        const bypassPayment=async()=>{
            const saveOrderRes=await fetch("/api/orders",{
                method:'POST',
                headers:{
                    'Content-Type':'application/json',
                    Authorization:`Bearer ${user.token}`
                },
                body:JSON.stringify({
                    items:cartItems.map((item) => ({
                        productId:item._id || item.productid || item.id,
                        qty:item.qty,
                        price:item.price,
                    })),
                    totalAmount:totalPrice,
                    address,
                    paymentId:`bypass_txt_`+ Date.now(),
                })

        });
        if(saveOrderRes.ok){
            dispatch(clearCart());
            navigate("/order-success");
        }else{
            const data=await saveOrderRes.json();
            alert(data.message || "Failed to save order");
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            alert("Please login first.");
            navigate("/login");
            return;
        }
        handlePayment();
    };
    return (
        <div className="checkout-container">
           <h2>Checkout</h2> 
           <div className="checkout-content">
            <form onSubmit={handleSubmit} className="checkout-form">
                <h3>Shipping Address</h3>
                <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                /><br></br>
                <br></br>
                <input
                    type="text"
                    placeholder="Street"
                    required
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                /><br></br>
                <br></br>
                <input
                    type="text"
                    placeholder="City"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                /><br></br>
                <br></br>
                <input
                    type="text"
                    placeholder="State"
                    required
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                /><br></br>
                <br></br>
                <input
                    type="text"
                    placeholder="Postal Code"
                    required
                    value={address.postalCode}
                    onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                /><br></br>
                <br></br>
                <input
                    type="text"
                    placeholder="Country"
                    required
                    value={address.country}
                    onChange={(e) => setAddress({ ...address, country: e.target.value })}
                />
                <div className="checkout-summary">
                    <h4>Total to pay: ${totalPrice.toFixed(2)}</h4>
                    <button type="submit" className="btn">Pay Now</button>
                </div>
            </form>
           </div>
        </div>
    );
};

export default Checkout;