import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar.js";
import Services from "./pages/Services.js";
import Doctors from "./pages/doctors.js";
import Home from "./pages/home.js";
import Reviews from "./pages/reviews.js";
import Contact from "./pages/contact.js";
import Profile from "./pages/profile.js";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/services" element={<Services />}></Route>
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
