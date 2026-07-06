export default function PurchaseStats({

  purchases = [],

}) {

  const today = new Date();

  let todayPurchases = 0;

  let monthPurchases = 0;

  let totalAmount = 0;

  const totalVouchers = purchases.length;

  purchases.forEach((purchase) => {

    const amount = Number(purchase.amount || 0);

    totalAmount += amount;

    if (purchase.created_at) {

      const date = new Date(purchase.created_at);

      if (

        date.getDate() === today.getDate() &&

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        todayPurchases += amount;

      }

      if (

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        monthPurchases += amount;

      }

    }

    else {

      todayPurchases += amount;

      monthPurchases += amount;

    }

  });

  const cards = [

    {

      title: "Today's Purchases",

      value: `₹ ${todayPurchases.toLocaleString()}`,

      icon: "📦",

      color: "bg-blue-600",

    },

    {

      title: "This Month",

      value: `₹ ${monthPurchases.toLocaleString()}`,

      icon: "📅",

      color: "bg-green-600",

    },

    {

      title: "Total Vouchers",

      value: totalVouchers,

      icon: "🧾",

      color: "bg-purple-600",

    },

    {

      title: "Total Amount",

      value: `₹ ${totalAmount.toLocaleString()}`,

      icon: "💰",

      color: "bg-yellow-600",

    },

  ];

  return (

    <div

      className="

      mt-8

      grid

      gap-6

      md:grid-cols-2

      xl:grid-cols-4

      "

    >

      {cards.map((card) => (

        <div

          key={card.title}

          className="

          rounded-2xl

          bg-[#111827]

          border

          border-white/10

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

            items-center

            justify-center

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