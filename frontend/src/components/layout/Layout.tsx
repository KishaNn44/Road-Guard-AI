import { Outlet } from "react-router-dom";
import { useTheme } from "../../context/useTheme";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout() {
  const { theme } = useTheme();

  return (
    <div className={`app-shell theme-${theme} flex min-h-screen`}>
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}