import Sidebar from "./components/sidebar.js";
import Services from "./pages/Services.js";
function App() {
  return(
    <div style={{ display: "flex" }}>
      <Sidebar />     
      <Services />
    </div>
  );
}

export default App;
