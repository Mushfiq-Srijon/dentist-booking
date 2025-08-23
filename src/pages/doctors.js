import React from "react";
import "./doctors.css";

function Doctors() {
    const doctors = [
        {
            name: "Dr. Anik Rahman",
            email: "anika.rahman@gmail.com",
            phone: "+8801345678921",
            img: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            name: "Dr. Rahim Uddin",
            email: "rahim.uddin@gmail.com",
            phone: "+8801345876921",
            img: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            name: "Dr. Sabikun Alam",
            email: "alam.sabikun2001@gmail.com",
            phone: "+8801319610679",
            img: "https://randomuser.me/api/portraits/women/65.jpg"
        },
        {
            name: "Dr. Maruf Islam",
            email: "marufbhai@gmail.com",
            phone: "+8801345672981",
            img: "https://randomuser.me/api/portraits/men/75.jpg"
        }

    ];

    return (
        <div className="doctors-container">
            <h2>Our Doctors</h2>

            <div className="doctor-list">
                {doctors.map((doc, index) => (
                    <div className="doctor-card" key={index}>
                        <img src={doc.img} alt={doc.name} />
                        <h3>{doc.name}</h3>
                        <p>{doc.email}</p>
                        <p>{doc.phone}</p>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default Doctors;