import { useState } from "react";
import "./sidebar.css";
import { Link } from "react-router-dom";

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
                <li>
                    <Link to="/home">
                        <span className="icon">🏠︎</span>
                        <span className="text">Home</span>
                    </Link>
                </li>
                <li>
                    <Link to="/services">
                        <span className="icon">🦷</span>
                        <span className="text">Services</span>
                    </Link>
                </li>
                <li>
                    <Link to="/doctors">
                        <span className="icon">🪪</span>
                        <span className="text">Doctors</span>
                    </Link>
                </li>
                <li>
                    <Link to="/reviews">
                        <span className="icon">⭐</span>
                        <span className="text">Reviews</span>
                    </Link>
                </li>
                <li>
                    <Link to="/contact">
                        <span className="icon">🕿</span>
                        <span className="text">Contact</span>
                    </Link>
                </li>
                <li className="profile">
                    <Link to="/profile">
                        <span className="icon">👤</span>
                        <span className="text">Profile</span>
                    </Link>
                </li>
            </ul>

        </div>
    );
}

export default Sidebar;
