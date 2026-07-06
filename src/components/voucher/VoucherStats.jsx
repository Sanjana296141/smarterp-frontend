import { useMemo } from "react";

export default function VoucherStats({

  data = [],

  title = "Voucher",

}) {

  const stats = useMemo(() => {

    const today = new Date();

    let todayCount = 0;

    let monthAmount = 0;

    let completed = data.length;

    let pending = 0;

    data.forEach((item) => {

      const amount = Number(item.amount || 0);

      monthAmount += amount;

      if (item.created_at) {

        const date = new Date(item.created_at);

        if (

          date.getDate() === today.getDate() &&

          date.getMonth() === today.getMonth() &&

          date.getFullYear() === today.getFullYear()

        ) {

          todayCount++;

        }

      }

      else {

        todayCount++;

      }

    });

    return {

      todayCount,

      monthAmount,

      completed,

      pending,

    };

  }, [data]);

  const cards = [

    {

      title: `Today's ${title}`,

      value: stats.todayCount,

      icon: "📅",

      color: "bg-blue-600",

    },

    {

      title: "This Month",

      value: `₹${stats.monthAmount.toLocaleString()}`,

      icon: "💰",

      color: "bg-green-600",

    },

    {

      title: "Pending",

      value: stats.pending,

      icon: "⏳",

      color: "bg-orange-500",

    },

    {

      title: "Completed",

      value: stats.completed,

      icon: "✅",

      color: "bg-purple-600",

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

            <h2 className="mt-3 text-4xl font-bold text-white">

              {card.value}

            </h2>

          </div>

          <div

            className={`

            ${card.color}

            h-16

            w-16

            rounded-xl

            flex

            items-center

            justify-center

            text-3xl

            `}

          >

            {card.icon}

          </div>

        </div>

      ))}

    </div>

  );

}