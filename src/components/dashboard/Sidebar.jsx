export default function Sidebar() {

  const menus = [

    "Dashboard",

    "Masters",

    "Transactions",

    "Inventory",

    "Accounting",

    "Banking",

    "GST",

    "Reports",

    "Administration",

  ];

  return (

    <aside
      className="
      w-72
      min-h-screen
      bg-[#111827]
      border-r
      border-white/10
      "
    >

      <div className="p-8">

        <h1 className="text-3xl font-bold text-white">
          SmartERP
        </h1>

        <p className="text-gray-400 mt-2">
          Business Management
        </p>

      </div>

      <nav className="px-4">

        {menus.map((menu) => (

          <button
            key={menu}
            className="
            w-full
            mb-3
            rounded-xl
            px-5
            py-4
            text-left
            text-white
            hover:bg-blue-600
            transition
            "
          >
            {menu}
          </button>

        ))}

      </nav>

    </aside>

  );
}