import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Dashboard from "./Pages/Dashboard";
import AddVehicle from "./Pages/AddVehicle";
import EditVehicules from "./Pages/EditVehicules";
import { Toaster } from "react-hot-toast";
import Rentals from "./Pages/Rentals";
import Category from "./Pages/Category";
export default function App() {
  // router

  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/rentals" element={<Rentals />} />
          <Route path="/category" element={<Category />} />
          <Route path="/add-vehicle" element={<AddVehicle />} />
          <Route path="/edit-vehicle/:id" element={<EditVehicules />} />
        </Routes>
      </div>
    </Router>
  );
}
