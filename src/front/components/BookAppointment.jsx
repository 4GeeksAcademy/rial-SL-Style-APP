import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createAppointment, getServices } from "../apiActions";

export const BookAppointment = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        description: "",
        service_id: ""
    });

    useEffect(() => {
        const loadServices = async () => {
            const result = await getServices();
            if (result.success) {
                setServices(result.data);
                if (result.data.length > 0) {
                    setFormData(prev => ({ ...prev, service_id: result.data[0].id}));
                }
            }
        };
        loadServices();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSend = {
            ...formData,
            service_id: parseInt(formData.service_id),
            time: formData.time.slice(0, 5)
        };
        const result = await createAppointment(dataToSend);
        if (result.success) {
            alert("¡Appointment scheduled successfully!");
            navigate("/mis-citas");
        } else {
            alert(result.message || "Error scheduling appointment");
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h2 className="text-center mb-4">Book a new appointment</h2>
            <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">

                <div className="mb-3">
                    <label className="form-label">Service</label>
                    <select 
                        className="form-select" 
                        required 
                        value={formData.service_id}
                        onChange={(e) => setFormData({...formData, service_id: e.target.value})}
                    >
                        <option value="">Select a service...</option>
                        {services.map(service => (
                            <option key={service.id} value={service.id}>
                                {service.name} - ${service.price}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input type="date" className="form-control" required
                        onChange={(e) => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input type="time" className="form-control" required
                        onChange={(e) => setFormData({...formData, time: e.target.value})} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Description / Notes</label>
                    <textarea className="form-control" rows="3"
                        onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
                <button type="submit" className="btn btn-success w-100">Confirm Appointment</button>
            </form>
        </div>
    );
};
