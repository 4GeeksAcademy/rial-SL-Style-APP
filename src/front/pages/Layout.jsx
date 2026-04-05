import { Outlet } from "react-router-dom/dist"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => {

    const initialOptions = {
        "client-id": "test",
        currency: "USD",
        intent: "capture",
    };

    return (
        <PayPalScriptProvider options={initialOptions}>
            <ScrollToTop>
                <Navbar />
                    <Outlet />
                <Footer />
            </ScrollToTop>
        </PayPalScriptProvider>
    )
}