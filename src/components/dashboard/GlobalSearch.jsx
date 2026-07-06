import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const pages = [
  { title: "Dashboard", path: "/dashboard" },
  { title: "Company Selection", path: "/companies" },

  { title: "Ledger", path: "/ledger" },
  { title: "Groups", path: "/groups" },
  { title: "Stock Items", path: "/stock-items" },
  { title: "Units", path: "/units" },

  { title: "Customers", path: "/customers" },
  { title: "Suppliers", path: "/suppliers" },

  { title: "Sales Voucher", path: "/sales-voucher" },
  { title: "Purchase Voucher", path: "/purchase-voucher" },

  { title: "Inventory", path: "/inventory" },

  { title: "Reports", path: "/reports" },

  { title: "GST", path: "/gst" },
];

export default function GlobalSearch({

  open,

  onClose,

}) {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {

    return pages.filter((page) =>
      page.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [search]);

  if (!open) return null;

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/60
      flex
      justify-center
      items-start
      pt-28
      z-50
      "
    >

      <div
        className="
        w-[650px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        overflow-hidden
        "
      >

        <input
          autoFocus
          placeholder="Search modules..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
          w-full
          bg-transparent
          border-b
          border-white/10
          px-6
          py-5
          text-lg
          text-white
          outline-none
          "
        />

        <div className="max-h-[400px] overflow-auto">

          {filtered.length === 0 && (

            <div className="p-6 text-gray-400">

              No Results Found

            </div>

          )}

          {filtered.map((page) => (

            <button

              key={page.title}

              onClick={() => {

                navigate(page.path);

                onClose();

              }}

              className="
              w-full
              px-6
              py-4
              text-left
              text-white
              hover:bg-blue-600
              transition
              "

            >

              {page.title}

            </button>

          ))}

        </div>

      </div>

    </div>

  );

}