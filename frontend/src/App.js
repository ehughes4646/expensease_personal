import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateClaim from "./pages/CreateClaim";
import EditOCR from "./pages/EditOCR";
import SubmitReceipt from "./pages/SubmitReceipt";
import Notifications from "./pages/Notifications";



function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-claim" element={<CreateClaim />} />
        <Route path="/edit-ocr" element={<EditOCR />} />
        <Route path="/attach-receipt" element={<SubmitReceipt />} />
        <Route path="/notification" element={<Notifications />} />
    </Routes>
  );
}

export default App;



