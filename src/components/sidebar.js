import { useState } from "react";
import "./sidebar.css";

function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
            <div className="sidebar-header">
                <h2>Smile Studio</h2>
            </div>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="sidebar-toggle"
            >
                {isOpen ? "◀" : "▶"}
            </button>

            <ul className="sidebar-menu">
                <li>Home</li>
                <li>Services</li>
                <li>Doctors</li>
            </ul>
        </div>
    );
}

export default Sidebar;
