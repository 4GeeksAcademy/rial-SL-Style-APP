import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../apiActions";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const ProductList = () => {
    const [products, setProducts] = useState([]);
    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        const loadProducts = async () => {
            const result = await getProducts();
            if (result.success) setProducts(result.data);
        };
        loadProducts();
    }, []);

    const addToCart = (product) => {

        const token = sessionStorage.getItem("token");
        
        if (!token) {
            alert("Please log in to make a purchase.");
            navigate("/login");
            return;
        }

        dispatch({ type: 'add_to_cart', payload: product });
        alert(`${product.name} added successfully`);
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Our Store</h2>
            <div className="row">
                {products.map(product => (
                    <div className="col-md-4 mb-4" key={product.id}>
                        <div className="card h-100 shadow-sm">
                            <img 
                                src={product.image_url || "https://via.placeholder.com"}
                                className="card-img-top"
                                alt={product.name} 
                                style={{
                                    height: "250px", 
                                    objectFit: "contain",
                                    padding: "15px",
                                    backgroundColor: "#f8f9fa"
                                }} 
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text text-muted">{product.description}</p>
                                <h4 className="mt-auto text-primary">${parseFloat(product.price).toFixed(2)}</h4>
                                <button className="btn btn-primary mt-2" onClick={() => addToCart(product)}>
                                    Add to Cart 🛒
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
