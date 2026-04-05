export const signUp = async (formData) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                is_active: true,
                is_admin: false
            })
        });
        const data = await response.json();
        return { success: response.ok, message: data.msg, data };
    } catch (error) {
        return { success: false, message: "Error de conexión" };
    }
};

export const login = async (email, password) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            sessionStorage.setItem("token", data.token);
            return { success: true, data };
        }
        return { success: false, message: data.msg };
    } catch (error) {
        return { success: false, message: "Error de conexión" };
    }
};

export const getMyAppointments = async () => {
    try {
        const token = sessionStorage.getItem("token"); // Recuperamos el token guardado
        
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/my-appointments`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}` // <--- El "pasaporte" para entrar
            }
        });

        const data = await response.json();
        
        if (response.ok) {
            return { success: true, data };
        }
        return { success: false, message: data.msg || "Error al obtener citas" };

    } catch (error) {
        return { success: false, message: "Error de conexión con el servidor" };
    }
};

export const createAppointment = async (formData) => {
    try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/appointments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}` // <--- El token para que el backend sepa quién eres
            },
            body: JSON.stringify(formData)
        });
        const data = await response.json();
        return { success: response.ok, data };
    } catch (error) {
        return { success: false, message: "Error de conexión con el servidor" };
    }
};

export const getServices = async () => {
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/services`);
        const data = await response.json();
        return { success: response.ok, data };
    } catch (error) {
        return { success: false };
    }
};

export const getProducts = async () => {
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/products`)
        const data = await response.json();
        return { success: response.ok, data };
    } catch (error) {
        return { success: false };
    }
};

