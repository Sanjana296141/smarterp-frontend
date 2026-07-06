import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {

  return (

    <div className="min-h-screen bg-[#0B1120] flex">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main
          className="
          flex-1
          overflow-auto
          p-8
          "
        >
          {children}
        </main>

      </div>

    </div>

  );
}