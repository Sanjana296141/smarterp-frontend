export default function GodownStats({

  godowns = [],

}) {

  const today = new Date();

  let todayGodowns = 0;

  let monthGodowns = 0;

  const totalGodowns = godowns.length;

  const uniqueLocations = new Set(

    godowns.map((godown) => godown.location)

  ).size;

  const uniqueManagers = new Set(

    godowns
      .filter((godown) => godown.manager)
      .map((godown) => godown.manager)

  ).size;

  godowns.forEach((godown) => {

    if (godown.created_at) {

      const date = new Date(godown.created_at);

      if (

        date.getDate() === today.getDate() &&

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        todayGodowns++;

      }

      if (

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        monthGodowns++;

      }

    }

  });

  const cards = [

    {

      title: "Total Godowns",

      value: totalGodowns,

      icon: "🏬",

      color: "bg-blue-600",

    },

    {

      title: "Locations",

      value: uniqueLocations,

      icon: "📍",

      color: "bg-green-600",

    },

    {

      title: "Managers",

      value: uniqueManagers,

      icon: "👤",

      color: "bg-purple-600",

    },

    {

      title: "Created This Month",

      value: monthGodowns,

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