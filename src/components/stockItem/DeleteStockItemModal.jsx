export default function DeleteStockItemModal({

  open,

  item,

  onClose,

  onDelete,

}) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div
        className="
        w-[430px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        <h2 className="text-2xl font-bold text-white">

          Delete Stock Item

        </h2>

        <p className="mt-4 text-gray-400">

          Are you sure you want to delete this stock item?

        </p>

        <h3 className="mt-3 text-xl font-semibold text-white">

          {item?.name}

        </h3>

        <div className="mt-8 flex justify-end gap-4">

          {/* Cancel */}

          <button

            onClick={onClose}

            className="
            rounded-xl
            bg-gray-700
            hover:bg-gray-600
            px-5
            py-3
            text-white
            transition
            "

          >

            Cancel

          </button>

          {/* Delete */}

          <button

            onClick={() => onDelete(item.id)}

            className="
            rounded-xl
            bg-red-600
            hover:bg-red-700
            px-5
            py-3
            text-white
            transition
            "

          >

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}