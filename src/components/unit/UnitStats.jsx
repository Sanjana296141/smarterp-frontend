export default function UnitStats({

  units = [],

}) {

  const today = new Date();

  let todayUnits = 0;

  let monthUnits = 0;

  const totalUnits = units.length;

  const uniqueSymbols = new Set(

    units.map((unit) => unit.symbol)

  ).size;

  units.forEach((unit) => {

    if (unit.created_at) {

      const date = new Date(unit.created_at);

      if (

        date.getDate() === today.getDate() &&

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        todayUnits++;

      }

      if (

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        monthUnits++;

      }

    }

  });

  const cards = [

    {

      title: "Total Units",

      value: totalUnits,

      icon: "📦",

      color: "bg-blue-600",

    },

    {

      title: "Unique Symbols",

      value: uniqueSymbols,

      icon: "🔤",

      color: "bg-purple-600",

    },

    {

      title: "Created This Month",

      value: monthUnits,

      icon: "📅",

      color: "bg-green-600",

    },

    {

      title: "Created Today",

      value: todayUnits,

      icon: "🆕",

      color: "bg-orange-600",

    },

  ];

  return (

    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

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