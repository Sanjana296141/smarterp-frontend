import DashboardLayout from "../components/dashboard/DashboardLayout";
import ModuleCard from "../components/dashboard/ModuleCard";
import StatsCard from "../components/dashboard/StatsCard";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useKeyboardShortcuts from "../hooks/useKeyboardShortcuts";
import GlobalSearch from "../components/dashboard/GlobalSearch";
import RecentActivities from "../components/dashboard/RecentActivities";

export default function Dashboard() {

  const navigate = useNavigate();

  // ==========================================
  // Keyboard Shortcuts
  // ==========================================

  useEffect(() => {

    const handleShortcut = (e) => {

      // Ignore shortcuts while typing
      const tag = document.activeElement.tagName;

      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        document.activeElement.isContentEditable
      ) {
        return;
      }

      // ALT + L → Masters
      if (e.altKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        navigate("/masters");
      }

      // ALT + B → Accounting
      if (e.altKey && e.key.toLowerCase() === "b") {
        e.preventDefault();
        navigate("/accounting");
      }

      // CTRL + I → Inventory
      if (e.ctrlKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        navigate("/inventory");
      }

      // F5 → Payment
      if (e.key === "F5") {
        e.preventDefault();
        navigate("/transactions/payment");
      }

      // F6 → Receipt
      if (e.key === "F6") {
        e.preventDefault();
        navigate("/transactions/receipt");
      }

      // F7 → Journal
      if (e.key === "F7") {
        e.preventDefault();
        navigate("/transactions/journal");
      }

      // F8 → Sales
      if (e.key === "F8") {
        e.preventDefault();
        navigate("/transactions/sales");
      }

      // F9 → Purchase
      if (e.key === "F9") {
        e.preventDefault();
        navigate("/transactions/purchase");
      }

    };

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };

  }, [navigate]);

  // ==========================================

  const stats = [

    {
      title: "Today's Sales",
      value: "",
      color: "bg-green-600",
      icon: "💰",
    },

    {
      title: "Today's Purchase",
      value: "",
      color: "bg-blue-600",
      icon: "🛒",
    },

    {
      title: "Receipts",
      value: "",
      color: "bg-purple-600",
      icon: "📥",
    },

    {
      title: "Payments",
      value: "",
      color: "bg-red-600",
      icon: "📤",
    },

  ];

  const modules = [

    {
      title: "Masters",
      description: "Manage Ledgers, Groups, Units & Stock Items",
      shortcut: "ALT + L",
      color: "bg-blue-600",
    },

    {
      title: "Transactions",
      description: "Payment, Receipt, Journal, Sales & Purchase",
      shortcut: "F5 - F9",
      color: "bg-green-600",
    },

    {
      title: "Inventory",
      description: "Items, Stock Transfer & Stock Reports",
      shortcut: "CTRL + I",
      color: "bg-orange-500",
    },

    {
      title: "Accounting",
      description: "Balance Sheet, Trial Balance, P&L",
      shortcut: "ALT + B",
      color: "bg-purple-600",
    },

  ];

  const [searchOpen, setSearchOpen] = useState(false);

  useKeyboardShortcuts(
    () => setSearchOpen(true),
    () => setSearchOpen(false)
  );

  return (

    <DashboardLayout>

      <h1 className="text-4xl font-bold text-white">
        Welcome to SmartERP 👋
      </h1>

      <p className="mt-3 text-gray-400">
        Choose a module to continue.
      </p>

      {/* Dashboard Stats */}

      <div
        className="
        mt-10
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-4
        "
      >

        {stats.map((item) => (

          <StatsCard
            key={item.title}
            title={item.title}
            value={item.value}
            color={item.color}
            icon={item.icon}
          />

        ))}

      </div>

      {/* Modules */}

      <div
        className="
        mt-10
        grid
        gap-8
        md:grid-cols-2
        xl:grid-cols-4
        "
      >

        {modules.map((module) => (

          <ModuleCard

            key={module.title}

            title={module.title}

            description={module.description}

            shortcut={module.shortcut}

            color={module.color}

            onClick={() => {

              switch (module.title) {

                case "Masters":
                  navigate("/masters");
                  break;

                case "Transactions":
                  navigate("/transactions");
                  break;

                case "Inventory":
                  navigate("/inventory");
                  break;

                case "Accounting":
                  navigate("/accounting");
                  break;

                default:
                  break;

              }

            }}

          />

        ))}

      </div>

      {/* Recent Activities */}

      <RecentActivities />

      {/* Global Search */}

      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

    </DashboardLayout>

  );

}