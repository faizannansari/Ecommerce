import React,{useEffect,useState} from "react";
import { useParams,Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {addToCart} from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail=()=>{
    const {id}=useParams();
    const [product,setProduct]=useState(null);
    const[loading,setLoading]=useState(true);
    const dispatch=useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);

    useEffect(()=>{
        // Simulate an API call to fetch product details
        const fetchProduct = async () => {
            setLoading(true);
            try {
                // Replace this with your actual API call
                const res = await fetch(`/api/products/${id}`);
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart=()=>{
        if(product){
        const existingItem = cartItems.find((item) => (item._id ?? item.productid ?? item.id) === product._id);
        const nextQty = (existingItem?.qty ?? 0) + 1;
        const cartItem = {
            _id: product._id,
            productid: product._id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            qty: nextQty,
        };

        dispatch(addToCart(cartItem));
        alert('Product added to cart!');
    }
};
if(loading)
    return <div style={{ textAlign: 'center', margin: '100px', color:'#f97316' }}>Loading product...</div>;
    if(!product)
        return <div style={{ textAlign: 'center', margin: '100px', color:'#ef4444' }}>Product not found.</div>;


return(
    <div className="product-detail-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* Breadcrumb Navigation */}
        <div style={{ color: '#a1a1aa', marginBottom: '20px',fontSize:'0.95rem' }}>
            <Link to="/" style={{ color: '#f97316' }}>Home</Link> / <Link to="/shop" style={{ color: '#f97316' }}>shop</Link> / {product.category} /<span style={{ color: '#fff' }}>
                 {product.name}</span>
        </div>
        <div className="product-detail">
            {/* left side Image */}
            <div className="detail-image-container">
                <img src={product.imageUrl} alt={product.name} className="detail-image" />
            </div>
            {/* right side  information details */}
            <div className="detail-info">
                <h2 style={{fontSize:'2.8rem',marginBottom:'10px'}}>{product.name}</h2>
                <p className="detail-price" style={{fontSize:'2.5rem',margin:'15px 0'}}>${product.price.toFixed(2)}</p>
                {/* Description */}
                <div style={{marginBottom:'25px'}}>
                    <h4 style={{color:'#fff',marginBottom:'10px'}}>product Description</h4>
                    <p style={{color:'#a1a1aa',lineHeight:'1.8'}}>{product.description}</p>
                </div>
                {/* cart & stock actions */}
                <div style={{display:'flex',alignItems:'center',gap:'20px'}}>
                    <button onClick={handleAddToCart} className="btn" style={{flexGrow:'1',padding:'18px',fontSize:'1.2rem'}}>
                        Add to shopping cart</button>
                        </div>
                        <p style={{marginTop:'20px',color:product.stock>0?'#10b981':'#ef4444',fontWeight:'600'}}>
                            {product.stock > 0 ? `In Stock (${product.stock}units available)` : 'Out of Stock'}</p>
             </div>
        </div>
        </div>
   );
};

export default ProductDetail;
