export default function BankBookStats({ report }) {

  const cards = [

    {

      title: "Total Receipt",

      value: `₹ ${Number(

        report.total_receipts || 0

      ).toLocaleString()}`,

      icon: "🏦",

      color: "bg-green-600",

    },

    {

      title: "Total Payment",

      value: `₹ ${Number(

        report.total_payments || 0

      ).toLocaleString()}`,

      icon: "💳",

      color: "bg-red-600",

    },

    {

      title: "Closing Balance",

      value: `₹ ${Number(

        report.closing_bank_balance || 0

      ).toLocaleString()}`,

      icon: "💰",

      color: "bg-blue-600",

    },

    {

      title: "Transactions",

      value: report.bank_book?.length || 0,

      icon: "📒",

      color: "bg-purple-600",

    },

  ];

  return (

    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => (

        <div

          key={card.title}

          className="bg-[#111827] border border-white/10 rounded-2xl p-6 flex justify-between items-center"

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

            className={`${card.color} h-14 w-14 rounded-xl flex justify-center items-center text-2xl`}

          >

            {card.icon}

          </div>

        </div>

      ))}

    </div>

  );

}