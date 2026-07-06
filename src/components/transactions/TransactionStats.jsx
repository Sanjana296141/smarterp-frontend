export default function TransactionStats() {

  const stats = [

    {
      title: "Today's Vouchers",
      value: "0",
      icon: "🧾",
      color: "bg-blue-600",
    },

    {
      title: "Receipts",
      value: "0",
      icon: "💰",
      color: "bg-green-600",
    },

    {
      title: "Payments",
      value: "0",
      icon: "💸",
      color: "bg-red-600",
    },

    {
      title: "Sales",
      value: "0",
      icon: "📈",
      color: "bg-purple-600",
    },

  ];

  return (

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

        <div

          key={item.title}

          className="
          rounded-2xl
          bg-[#111827]
          border
          border-white/10
          p-6
          "

        >

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-400">

                {item.title}

              </h3>

              <h1 className="mt-3 text-4xl font-bold text-white">

                {item.value}

              </h1>

            </div>

            <div

              className={`
                ${item.color}
                h-16
                w-16
                rounded-xl
                flex
                items-center
                justify-center
                text-3xl
              `}

            >

              {item.icon}

            </div>

          </div>

        </div>

      ))}

    </div>

  );

}