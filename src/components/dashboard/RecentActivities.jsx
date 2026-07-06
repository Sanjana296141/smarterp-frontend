const activities = [

  {
    id: 1,
    title: "Company Created",
    time: "Today • 10:30 AM",
  },

  {
    id: 2,
    title: "Customer Added",
    time: "Today • 11:10 AM",
  },

  {
    id: 3,
    title: "Sales Invoice Generated",
    time: "Today • 12:05 PM",
  },

  {
    id: 4,
    title: "Payment Received",
    time: "Today • 1:15 PM",
  },

  {
    id: 5,
    title: "Purchase Voucher Created",
    time: "Today • 2:40 PM",
  },

];

export default function RecentActivities() {

  return (

    <div
      className="
      mt-10
      rounded-2xl
      bg-[#111827]
      border
      border-white/10
      p-6
      "
    >

      <h2 className="text-2xl font-bold text-white">

        Recent Activities

      </h2>

      <div className="mt-6 space-y-4">

        {activities.map((activity) => (

          <div
            key={activity.id}
            className="
            flex
            items-center
            justify-between
            rounded-xl
            bg-[#1F2937]
            px-5
            py-4
            hover:bg-[#263448]
            transition
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                h-3
                w-3
                rounded-full
                bg-green-500
                "
              />

              <div>

                <h3 className="text-white font-medium">

                  {activity.title}

                </h3>

                <p className="text-sm text-gray-400">

                  {activity.time}

                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}