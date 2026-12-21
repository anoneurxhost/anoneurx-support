import { Outlet } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";

const PublicLayout = () => (
  <div className="relative min-h-screen">
    <div className="relative z-10 flex min-h-screen flex-col">
      <RouteSEO />
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  </div>
);

export default PublicLayout;
