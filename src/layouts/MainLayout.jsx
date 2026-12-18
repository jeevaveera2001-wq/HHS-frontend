import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import useAuth from "../hooks/useAuth";
import getDashboardPath, { isStaffOrAdminRole } from "../utils/getDashboardPath";

function MainLayout() {
  const { user, loading } = useAuth();

  if (!loading && user && isStaffOrAdminRole(user.role)) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;
