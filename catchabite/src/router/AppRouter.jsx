import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/consumers/Home";
import Login from "../pages/consumers/Login";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
