import React, { useEffect } from "react"
import logoImageUrl from "../assets/Logo_SL.jpeg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const loadMessage = async () => {
		try {
			const backendUrl = import.meta.env.VITE_BACKEND_URL

			if (!backendUrl) throw new Error("VITE_BACKEND_URL is not defined in .env file")

			const response = await fetch(backendUrl + "/api/hello")
			const data = await response.json()

			if (response.ok) dispatch({ type: "set_hello", payload: data.message })

			return data

		} catch (error) {
			if (error.message) throw new Error(
				`Could not fetch the message from the backend.
				Please check if the backend is running and the backend port is public.`
			);
		}

	}

	useEffect(() => {
		loadMessage()
	}, []);

	const backdropStyle = {
		backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.2)), url('https://media.istockphoto.com/id/1923992090/photo/modern-hairdressing-and-beauty-salon-interior-with-pink-chairs-mirrors-cash-register-and.jpg?s=1024x1024&w=is&k=20&c=ueVO6-SpctNPyfhsxFtx28SHlBQmWkhuKTkmcRF8sNE=')`,
		backgroundSize: 'cover',
		backgroundPosition: 'center',
		minHeight: '90vh',
		width: '100%',
		margin: '0',
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center'
	};

	return (
		<div style={backdropStyle} className="d-flex align-items-center justify-content-center min-vh-100 w-100 pt-5">
			<div className="text-center mt-5">
				<h1
					className="mb-4 text-white"
					style={{
						fontFamily: "'Playfair Display', serif",
						fontSize: "5rem",                        
						fontWeight: "700",                       
						fontStyle: "italic",                    
						textShadow: "2px 2px 15px rgba(0,0,0,0.7)", 
						letterSpacing: "2px"                    
					}}
				>
					Sandra Lujan Style
				</h1>
				<p className="lead">
					<img src={logoImageUrl} className="img-fluid rounded-circle mb-3" alt="Logo SL" />
				</p>

			</div>
		</div>
	);
}; 