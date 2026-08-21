import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CaseList from "./pages/CaseList";
import CaseDetail from "./pages/CaseDetail";
import { ROUTES } from "./constants/routes";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
      <Route path={ROUTES.CASES} element={<CaseList />} />
      <Route path={ROUTES.CASE_DETAIL} element={<CaseDetail />} />
    </Routes>
  );
}
