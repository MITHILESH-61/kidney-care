import Navbar from "./components/layout/Navbar"
import "./App.css";
import Home from "./components/pages/home";
import { About } from "./components/pages/About";
import Prediction from "./components/pages/Prediction";
import PredictionResult  from "./components/pages/PredictionResult";
import { HealthGauge } from "./components/pages/HealthGauge";
import Diet  from "./components/pages/Diet";
import Sigup from "./components/auth/Sigup";
import Login from "./components/auth/Login";
import Reports from "./components/pages/Reports";
import { Footer } from "./components/layout/Footer";
import Contact from "./components/pages/Contact";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./context/ProtectedRoute";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      {/* Toast */}
      <Toaster richColors position="bottom-right" />

      <div className="min-h-screen flex flex-col">
        {/* Navbar visible on all pages */}
      <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/prediction" element={
            <ProtectedRoute>
              <Prediction />
            </ProtectedRoute>
          } />
          <Route path="/result" element={
            <ProtectedRoute>
              <Prediction />
            </ProtectedRoute>
          } />
          <Route path="/health-gauge" element={<HealthGauge />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Sigup />} />
          <Route path="/login" element={<Login />} />
          <Route path='/navbar' element={<Navbar />} />
          <Route path='/reports' element={
            <ProtectedRoute>
          
              <Reports />
            </ProtectedRoute>
            } />

          

          {/* Fallback */}
          <Route
            path="*"
            element={
              <div className="flex justify-center items-center h-screen text-xl">
                Page Not Found
              </div>
            }
          />

        </Routes>
        {/* Footer */}
          <Footer/>
      </div>
    </>
  );
}

export default App;
