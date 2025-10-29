import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginView from "../pages/LoginView";
// import Dashboard from "../pages/DashboardView";

import { App } from "../components/layout/App";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<LoginView />} />
        {/* <Route path="/auth/register" element={<About />} /> */}

        <Route path="/admin">
          <Route index={true} path="dashboard" element={<App />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
