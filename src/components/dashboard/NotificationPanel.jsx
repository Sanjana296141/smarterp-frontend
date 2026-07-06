export default function NotificationPanel({

  open,

  notifications,

  onClose,

  onClear,

}) {

  if (!open) return null;

  return (

    <div
      className="
      absolute
      right-8
      top-20
      w-96
      rounded-2xl
      bg-[#111827]
      border
      border-white/10
      shadow-2xl
      z-50
      "
    >

      <div
        className="
        flex
        items-center
        justify-between
        p-5
        border-b
        border-white/10
        "
      >

        <h2 className="text-lg font-semibold text-white">
          Notifications
        </h2>

        <button
          onClick={onClear}
          className="text-red-400 hover:text-red-300"
        >
          Clear All
        </button>

      </div>

      <div className="max-h-96 overflow-auto">

        {notifications.length === 0 ? (

          <div className="p-6 text-center text-gray-400">

            No Notifications

          </div>

        ) : (

          notifications.map((item) => (

            <div
              key={item.id}
              className="
              border-b
              border-white/10
              p-5
              hover:bg-[#1F2937]
              transition
              "
            >

              <h3 className="font-semibold text-white">

                {item.title}

              </h3>

              <p className="mt-2 text-sm text-gray-400">

                {item.message}

              </p>

            </div>

          ))

        )}

      </div>

    </div>

  );

}