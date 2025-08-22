import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import "./services.css";

function Services() {
    const [selectedService, setSelectedService] = useState("Teeth Whitening");
    const [selectedDoctor, setSelectedDoctor] = useState("Dr. Anika Rahman");
    const [selectedTime, setSelectedTime] = useState("");
    const [date, setDate] = useState(new Date());

    const services = ["Teeth Whitening", "Root Canal", "Braces", "Implants"];
    const doctors = ["Dr. Anika Rahman", "Dr. Rahim Uddin", "Dr. Sabikun Alam", "Dr. Maruf Islam"];
    const times = [
        "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
        "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
    ];

    return (
        <div className="services-container">
            <h2>Book an Appointment</h2>

            <div className="dropdowns">
                <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="dropdown"
                >
                    {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>

                <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="dropdown"
                >
                    {doctors.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
            </div>

            <div className="calendar-container">
                <Calendar onChange={setDate} value={date} />
            </div>

            <h3>
                Available Times on {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </h3>

            <div className="times-container">
                {times.map((time) => (
                    <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`time-button ${selectedTime === time ? "selected" : ""}`}
                    >
                        {time}
                    </button>
                ))}
            </div>

            <div className="confirm-container">
                <button
                    className="confirm-button"
                    onClick={() =>
                        alert(`Booking confirmed for 
                            ${selectedService} with 
                            ${selectedDoctor} at 
                            ${selectedTime} on 
                            ${date.toDateString()}`)
                    }
                >
                    Confirm Booking
                </button>
            </div>
        </div>
    );
}

export default Services;
