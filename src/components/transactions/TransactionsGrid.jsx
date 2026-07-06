import { useNavigate } from "react-router-dom";
import TransactionCard from "./TransactionCard";

export default function TransactionsGrid() {

  const navigate = useNavigate();

  const vouchers = [

    {
      title: "Payment Voucher",
      description: "Rent, Electricity, Salaries & Vendor Payments",
      icon: "💸",
      shortcut: "F5",
      color: "bg-red-600",
      path: "/transactions/payment",
    },

    {
      title: "Receipt Voucher",
      description: "Customer Payments & Cash Receipts",
      icon: "💰",
      shortcut: "F6",
      color: "bg-green-600",
      path: "/transactions/receipt",
    },

    {
      title: "Journal Voucher",
      description: "Adjustments, Corrections & Ledger Transfers",
      icon: "📘",
      shortcut: "F7",
      color: "bg-blue-600",
      path: "/transactions/journal",
    },

    {
      title: "Sales Voucher",
      description: "Create Sales Invoice & Update Inventory",
      icon: "🧾",
      shortcut: "F8",
      color: "bg-purple-600",
      path: "/transactions/sales",
    },

    {
      title: "Purchase Voucher",
      description: "Purchase Entry & Supplier Ledger",
      icon: "🛒",
      shortcut: "F9",
      color: "bg-orange-600",
      path: "/transactions/purchase",
    },

    {
      title: "Contra Voucher",
      description: "Cash to Bank, Bank to Cash & Transfers",
      icon: "🏦",
      shortcut: "CTRL + T",
      color: "bg-cyan-600",
      path: "/transactions/contra",
    },

    {
      title: "Credit Note",
      description: "Sales Returns",
      icon: "📄",
      shortcut: "ALT + F8",
      color: "bg-pink-600",
      path: "/transactions/credit-note",
    },

    {
      title: "Debit Note",
      description: "Purchase Returns",
      icon: "📑",
      shortcut: "ALT + F9",
      color: "bg-indigo-600",
      path: "/transactions/debit-note",
    },

  ];

  return (

    <div
      className="
      mt-10
      grid
      gap-8
      md:grid-cols-2
      xl:grid-cols-4
      "
    >

      {vouchers.map((voucher) => (

        <TransactionCard

          key={voucher.title}

          title={voucher.title}

          description={voucher.description}

          icon={voucher.icon}

          shortcut={voucher.shortcut}

          color={voucher.color}

          onClick={() => navigate(voucher.path)}

        />

      ))}

    </div>

  );

}