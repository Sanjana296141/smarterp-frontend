export default function CreditNoteStats({

  notes = [],

}) {

  const today = new Date();

  let todayAmount = 0;

  let monthAmount = 0;

  let totalAmount = 0;

  const totalNotes = notes.length;

  notes.forEach((note) => {

    const amount = Number(note.amount || 0);

    totalAmount += amount;

    if (note.created_at) {

      const date = new Date(note.created_at);

      if (

        date.getDate() === today.getDate() &&

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        todayAmount += amount;

      }

      if (

        date.getMonth() === today.getMonth() &&

        date.getFullYear() === today.getFullYear()

      ) {

        monthAmount += amount;

      }

    }

    else {

      todayAmount += amount;

      monthAmount += amount;

    }

  });

  const cards = [

    {

      title: "Today's Credit",

      value: `₹ ${todayAmount.toLocaleString()}`,

      icon: "📈",

      color: "bg-green-600",

    },

    {

      title: "This Month",

      value: `₹ ${monthAmount.toLocaleString()}`,

      icon: "📅",

      color: "bg-blue-600",

    },

    {

      title: "Total Credit Notes",

      value: totalNotes,

      icon: "📄",

      color: "bg-purple-600",

    },

    {

      title: "Total Amount",

      value: `₹ ${totalAmount.toLocaleString()}`,

      icon: "💰",

      color: "bg-emerald-600",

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