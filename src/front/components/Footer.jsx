import React from "react";

export const Footer = () => (
	<footer className="footer mt-auto py-4 text-center" 
			style={{ 
				backgroundColor: "#111",           // Negro profundo para resaltar el rosa
				borderTop: "3px solid #D63384",    // Línea rosa superior como tu logo
				color: "white" 
			}}>
		<div className="container">
			{/* Nombre de la peluquería con la fuente elegante que ya importamos */}
			<p className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem" }}>
				Sandra Luján Style
			</p>

			<p className="mb-3 small opacity-75">
				Where style meets elegance
			</p>
			
			<p className="mt-2 opacity-50" style={{ fontSize: "0.7rem" }}>
				Designed for SL Style App.
			</p>
		</div>
	</footer>
);
