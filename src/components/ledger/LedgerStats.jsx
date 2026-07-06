export default function LedgerStats({ ledgers }) {

  const total = ledgers.length;

  const customer = ledgers.filter(
    (l) => l.ledger_type === "Customer"
  ).length;

  const supplier = ledgers.filter(
    (l) => l.ledger_type === "Supplier"
  ).length;

  const bank = ledgers.filter(
    (l) => l.ledger_type === "Bank"
  ).length;

  const cash = ledgers.filter(
    (l) => l.ledger_type === "Cash"
  ).length;

  const expense = ledgers.filter(
    (l) => l.ledger_type === "Expense"
  ).length;

  const cards = [

    {
      title: "Total",
      value: total,
      color: "bg-blue-600",
      icon: "📒",
    },

    {
      title: "Customer",
      value: customer,
      color: "bg-green-600",
      icon: "👤",
    },

    {
      title: "Supplier",
      value: supplier,
      color: "bg-orange-600",
      icon: "🏢",
    },

    {
      title: "Bank",
      value: bank,
      color: "bg-cyan-600",
      icon: "🏦",
    },

    {
      title: "Cash",
      value: cash,
      color: "bg-yellow-600",
      icon: "💵",
    },

    {
      title: "Expense",
      value: expense,
      color: "bg-red-600",
      icon: "💸",
    },

  ];

  return (

    <div
      className="
      mt-8
      grid
      gap-5
      md:grid-cols-3
      xl:grid-cols-6
      "
    >

      {cards.map((card) => (

        <div
          key={card.title}
          className="
          rounded-xl
          bg-[#111827]
          p-5
          border
          border-white/10
          "
        >

          <div
            className={`
            ${card.color}
            h-12
            w-12
            rounded-xl
            flex
            items-center
            justify-center
            text-2xl
            `}
          >
            {card.icon}
          </div>

          <h3 className="mt-4 text-gray-400">

            {card.title}

          </h3>

          <h1 className="mt-2 text-3xl font-bold text-white">

            {card.value}

          </h1>

        </div>

      ))}

    </div>

  );

}