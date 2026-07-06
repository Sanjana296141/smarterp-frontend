import { useEffect, useState } from "react";
import NotificationPanel from "./NotificationPanel";

export default function Navbar() {
  const [date, setDate] = useState("");

  const [openNotifications, setOpenNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Company Created",
      message: "Sunrise Enterprises created successfully.",
    },
    {
      id: 2,
      title: "Payment Received",
      message: "₹15,000 received from Rahul Traders.",
    },
    {
      id: 3,
      title: "Invoice Generated",
      message: "Invoice #INV001 created successfully.",
    },
  ]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  useEffect(() => {
    const today = new Date();

    setDate(
      today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  return (
    <header
      className="
      h-20
      bg-[#111827]
      border-b
      border-white/10
      flex
      items-center
      justify-between
      px-8
      "
    >
      {/* LEFT */}

      <div className="flex items-center gap-6">
        {/* Search */}

        <button
          className="
          w-[380px]
          rounded-xl
          bg-[#1F2937]
          px-5
          py-3
          flex
          items-center
          justify-between
          hover:bg-[#273549]
          transition
          "
        >
          <span className="text-gray-400">
            🔍 Search...
          </span>

          <span
            className="
            rounded-md
            bg-[#0B1120]
            px-2
            py-1
            text-xs
            text-blue-400
            "
          >
            CTRL + K
          </span>
        </button>
      </div>

      {/* CENTER */}

      <div className="flex gap-3">
        <button className="bg-[#1F2937] rounded-lg px-4 py-2 text-white">
          F1 Company
        </button>

        <button className="bg-[#1F2937] rounded-lg px-4 py-2 text-white">
          F2 FY
        </button>

        <button className="bg-[#1F2937] rounded-lg px-4 py-2 text-white">
          F3 Info
        </button>

        <button className="bg-[#1F2937] rounded-lg px-4 py-2 text-white">
          F4 Calc
        </button>
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-6">
        <div className="text-right">
          <h3 className="font-semibold text-white">
            Sunrise Enterprises
          </h3>

          <p className="text-sm text-gray-400">
            {date}
          </p>
        </div>

        {/* Notification */}

        <div className="relative">
          <button
            onClick={() =>
              setOpenNotifications(!openNotifications)
            }
            className="relative text-2xl"
          >
            🔔

            {notifications.length > 0 && (
              <span
                className="
                absolute
                -top-2
                -right-2
                h-5
                w-5
                rounded-full
                bg-red-600
                text-xs
                text-white
                flex
                items-center
                justify-center
                "
              >
                {notifications.length}
              </span>
            )}
          </button>

          <NotificationPanel
            open={openNotifications}
            notifications={notifications}
            onClose={() =>
              setOpenNotifications(false)
            }
            onClear={clearNotifications}
          />
        </div>

        {/* Avatar */}

        <div
          className="
          h-12
          w-12
          rounded-full
          bg-blue-600
          flex
          items-center
          justify-center
          text-white
          font-bold
          "
        >
          A
        </div>
      </div>
    </header>
  );
}