import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Accounts from "./pages/Accounts";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/accounts" element={<Accounts />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;