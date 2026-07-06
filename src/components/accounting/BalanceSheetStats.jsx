export default function BalanceSheetStats({ report }) {

  const difference = Math.abs(
    report.total_assets - report.total_liabilities
  );

  const balanced =
    report.total_assets === report.total_liabilities;

  const cards = [

    {
      title: "Total Assets",
      value: `₹ ${Number(
        report.total_assets
      ).toLocaleString()}`,
      icon: "🏦",
      color: "bg-green-600",
    },

    {
      title: "Total Liabilities",
      value: `₹ ${Number(
        report.total_liabilities
      ).toLocaleString()}`,
      icon: "💳",
      color: "bg-red-600",
    },

    {
      title: "Difference",
      value: `₹ ${difference.toLocaleString()}`,
      icon: "⚖️",
      color: "bg-blue-600",
    },

    {
      title: "Status",
      value: balanced ? "Balanced" : "Not Balanced",
      icon: balanced ? "✅" : "❌",
      color: balanced
        ? "bg-purple-600"
        : "bg-orange-600",
    },

  ];

  return (

    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => (

        <div
          key={card.title}
          className="
          bg-[#111827]
          border
          border-white/10
          rounded-2xl
          p-6
          flex
          justify-between
          items-center
          "
        >

          <div>

            <p className="text-gray-400">

              {card.title}

            </p>

            <h2 className="mt-3 text-3xl font-bold text-white">

              {card.value}

            </h2>

          </div>

          <div
            className={`
            ${card.color}
            h-14
            w-14
            rounded-xl
            flex
            justify-center
            items-center
            text-2xl
            `}
          >

            {card.icon}

          </div>

        </div>

      ))}

    </div>

  );

}