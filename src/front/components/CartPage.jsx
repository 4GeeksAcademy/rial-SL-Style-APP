import React from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import { PayPalButtons } from "@paypal/react-paypal-js";

export const CartPage = () => {
    const { store, dispatch } = useGlobalReducer();

    
    const total = store.cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

    const removeItem = (id) => {
        dispatch({ type: "remove_from_cart", payload: id });
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">Your Shopping Cart 🛒</h2>

            {store.cart.length === 0 ? (
                <div className="text-center py-5">
                    <h4>Your cart is empty</h4>
                    <Link to="/products" className="btn btn-primary mt-3">Back to Shop</Link>
                </div>
            ) : (
                <div className="row">
                    {/* Lista de productos */}
                    <div className="col-md-8">
                        {store.cart.map((item) => (
                            <div className="card mb-3 shadow-sm border-0" key={item.id} style={{ borderRadius: "15px" }}>
                                <div className="row g-0 align-items-center p-3">
                                    {/* Imagen centrada y con fondo suave */}
                                    <div className="col-2 col-md-2 bg-light rounded d-flex align-items-center justify-content-center" style={{ height: "100px" }}>
                                        <img src={item.image_url} className="img-fluid" alt={item.name} style={{ maxHeight: "80px" }} />
                                    </div>

                                    {/* Info del Producto */}
                                    <div className="col-6 col-md-7 ps-3">
                                        <h5 className="mb-1 fw-bold">{item.name}</h5>
                                        <p className="text-muted small mb-2">{item.description}</p>
                                        <div className="d-flex align-items-center">
                                            <span className="badge bg-dark rounded-pill me-2">x{item.quantity || 1}</span>
                                            <span className="text-muted small">${item.price.toFixed(2)} c/u</span>
                                        </div>
                                    </div>

                                    {/* Precio Total y Acción */}
                                    <div className="col-4 col-md-3 text-end">
                                        <div className="h5 fw-bold mb-1">${(item.price * (item.quantity || 1)).toFixed(2)}</div>
                                        <button
                                            className="btn btn-sm text-danger p-0"
                                            onClick={() => removeItem(item.id)}
                                            style={{ fontSize: "0.8rem", textDecoration: "underline" }}
                                        >
                                            Remove one
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Resumen del pedido */}
                    <div className="col-md-4">
                        <div className="card shadow-sm p-4">
                            <h4>Summary</h4>
                            <hr />
                            <div className="d-flex justify-content-between h5 mb-3">
                                <span>Total:</span>
                                <span className="text-primary">${total.toFixed(2)}</span>
                            </div>

                            <PayPalButtons
                                style={{ layout: "vertical" }}
                                createOrder={(_, actions) => {
                                    return actions.order.create({
                                        purchase_units: [{
                                            amount: {
                                                value: total.toFixed(2),
                                            },
                                        }],
                                    });
                                }}
                                onApprove={(_, actions) => {
                                    return actions.order.capture().then((details) => {
                                        alert(`¡Gracias ${details.payer.name.given_name}! Your payment has been processed.`);
                                        
                                        dispatch({ type: "clear_cart" });
                                    });
                                }}
                            />

                            <Link to="/products" className="btn btn-link w-100 mt-2 text-muted">
                                ← Continue shopping
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
