import React from "react"
import { Link, useNavigate, useLocation } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();
	const navigate = useNavigate();
	const location = useLocation();
	const token = sessionStorage.getItem("token");

	const btnRosaStyle = {
		backgroundColor: "#D63384",
		border: "none",
		borderRadius: "50px",
		fontWeight: "600",
		color: "white",
		padding: "6px 18px"
	};

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		dispatch({ type: "logout" });
		navigate("/login")
	};

	const navbarStyle = {
		backgroundColor: "rgba(0, 0, 0, 0.4)",
		backdropFilter: "blur(8px)",
		borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
	};

	return (
		<nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm px-4"
			style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
			<div className="container">

				<Link to="/" style={{ textDecoration: 'none' }}>
					<span className="navbar-brand mb-0 h1 fw-bold text-white"
						style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "1px" }}>
						SL Style App
					</span>
				</Link>

				<div className="d-flex align-items-center ms-auto gap-3">

					{location.pathname === "/products" ? (

						<Link to="/cart" className="btn btn-sm text-white position-relative border-0">
							Cart 🛒
							{store.cart?.length > 0 && (
								<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
									style={{ fontSize: "0.6rem" }}>
									{store.cart.length}
								</span>
							)}
						</Link>
					) : (

						<Link to="/products" className="btn btn-outline-light btn-sm rounded-pill px-3">
							Products
						</Link>
					)}

					{token && (
						<>

							{store.user?.is_admin && (
								<a
									href={`${import.meta.env.VITE_BACKEND_URL}/admin/`}
									className="nav-link text-warning"
								>
									<i className="fas fa-user-shield me-1"></i> Backend Admin
								</a>
							)}

							<Link to="/mis-citas" className="btn btn-outline-light btn-sm rounded-pill px-3">
								My Appointments
							</Link>

							<Link to="/agendar"
								className="btn btn-sm text-white shadow-sm px-4 rounded-pill"
								style={{ backgroundColor: "#D63384", border: "none", fontWeight: "600" }}>
								Schedule an appointment
							</Link>

						</>
					)}

					{/*<Link to="/cart" className="btn btn-sm text-white position-relative border-0">
						Carrito 🛒
						{store.cart.length > 0 && (
							<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
								style={{ fontSize: "0.6rem" }}>
								{store.cart.length}
							</span>
						)}
					</Link>*/}

					<div className="ms-2 d-flex align-items-center gap-2">
						{!token ? (
							<>
								<Link to="/login" className="btn btn-link text-white text-decoration-none btn-sm fw-bold">
									Login
								</Link>
								<Link to="/signup">
									<button className="btn btn-light btn-sm px-3 rounded-pill fw-bold shadow-sm">
										Sign Up
									</button>
								</Link>
							</>
						) : (
							<div className="d-flex align-items-center gap-3">
								<span className="text-white small d-none d-md-inline">
									Hi, <strong>{store.user?.name || "Usuario"}</strong>
								</span>
								<button className="btn btn-danger btn-sm rounded-pill px-3" onClick={handleLogout}>
									Logout
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};