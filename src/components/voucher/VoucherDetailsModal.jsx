export default function VoucherDetailsModal({

  open,

  title,

  item,

  columns,

  onClose,

}) {

  if (!open || !item) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div
        className="
        w-[650px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        {/* Header */}

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold text-white">

            {title}

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        {/* Voucher Number */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Voucher No

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            VCH-{String(item.id).padStart(5, "0")}

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          {columns.map((column) => (

            <div

              key={column.key}

              className="flex justify-between border-b border-gray-700 pb-3"

            >

              <span className="text-gray-400">

                {column.label}

              </span>

              <span className="text-white font-medium">

                {item[column.key] ?? "-"}

              </span>

            </div>

          ))}

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end">

          <button

            onClick={onClose}

            className="
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            text-white
            "

          >

            Close

          </button>

        </div>

      </div>

    </div>

  );

}