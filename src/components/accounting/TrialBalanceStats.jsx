export default function TrialBalanceStats({

  totalLedgers,

  totalDebit,

  totalCredit,

}) {

  const difference = Math.abs(totalDebit - totalCredit);

  const cards = [

    {

      title: "Total Ledgers",

      value: totalLedgers,

      icon: "📒",

      color: "bg-blue-600",

    },

    {

      title: "Total Debit",

      value: `₹${Number(totalDebit).toLocaleString()}`,

      icon: "💰",

      color: "bg-green-600",

    },

    {

      title: "Total Credit",

      value: `₹${Number(totalCredit).toLocaleString()}`,

      icon: "💳",

      color: "bg-red-600",

    },

    {

      title: "Difference",

      value: `₹${difference.toLocaleString()}`,

      icon: "⚖️",

      color: "bg-purple-600",

    },

  ];

  return (

    <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-4 gap-6">

      {cards.map((card) => (

        <div

          key={card.title}

          className="bg-[#111827] border border-white/10 rounded-2xl p-6 flex justify-between items-center"

        >

          <div>

            <p className="text-gray-400">

              {card.title}

            </p>

            <h2 className="text-3xl font-bold text-white mt-3">

              {card.value}

            </h2>

          </div>

          <div

            className={`${card.color} h-14 w-14 rounded-xl flex justify-center items-center text-2xl`}

          >

            {card.icon}

          </div>

        </div>

      ))}

    </div>

  );

}