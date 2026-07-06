import { useNavigate } from "react-router-dom";
import MasterCard from "./MasterCard";

export default function MastersGrid() {

  const navigate = useNavigate();

  const masters = [

    {
      title: "Ledgers",
      description: "Customer, Supplier, Bank, Cash, Expense",
      icon: "📒",
      shortcut: "ALT + L",
      color: "bg-blue-600",
      path: "/masters/ledgers",
    },



    {
      title: "Stock Groups",
      description: "Electronics, Grocery, Furniture",
      icon: "📦",
      shortcut: "ALT + S",
      color: "bg-orange-600",
      path: "/masters/stock-groups",
    },

    {
      title: "Stock Items",
      description: "Create Products",
      icon: "🛒",
      shortcut: "CTRL + I",
      color: "bg-purple-600",
      path: "/masters/items",
    },

    

  ];

  return (

    <div
      className="
      mt-10
      grid
      gap-8
      md:grid-cols-2
      xl:grid-cols-3
      "
    >

      {masters.map((master) => (

        <MasterCard
          key={master.title}
          icon={master.icon}
          title={master.title}
          description={master.description}
          shortcut={master.shortcut}
          color={master.color}
          onClick={() => navigate(master.path)}
        />

      ))}

    </div>

  );
}