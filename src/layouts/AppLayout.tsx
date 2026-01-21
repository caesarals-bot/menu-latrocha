import Header from "@/components/Header";
import { Outlet } from "react-router";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-warm">
      <Header />
      <Outlet />
    </div>
  );
};

export default AppLayout;
