import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Generate from "../pages/Generate";
import Result from "../pages/Result";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;