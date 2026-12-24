import { Link, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";
import Complaints from "./pages/Complaints.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route
            path="*"
            element={
              <>
                <h1>Page not found</h1>
                <Link to="/">Go to dashboard</Link>
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
