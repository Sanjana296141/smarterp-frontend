export default function DeleteGodownModal({

  open,

  godown,

  onClose,

  onDelete,

}) {

  if (!open || !godown) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div
        className="
        w-[550px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        {/* Header */}

        <h2 className="text-3xl font-bold text-red-500">

          Delete Godown

        </h2>

        <p className="mt-4 text-gray-300">

          Are you sure you want to delete this Godown?

        </p>

        {/* Details */}

        <div className="mt-8 space-y-4">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Godown No

            </span>

            <span className="text-white">

              GD{String(godown.id).padStart(4, "0")}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Name

            </span>

            <span className="text-white">

              {godown.name}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Location

            </span>

            <span className="text-white">

              {godown.location}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Manager

            </span>

            <span className="text-white">

              {godown.manager || "-"}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Contact

            </span>

            <span className="text-white">

              {godown.contact || "-"}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Description

            </span>

            <span className="text-white text-right max-w-[250px]">

              {godown.description || "-"}

            </span>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">

          <button

            onClick={onClose}

            className="
            bg-gray-700
            hover:bg-gray-600
            px-5
            py-3
            rounded-xl
            text-white
            "

          >

            Cancel

          </button>

          <button

            onClick={() => onDelete(godown.id)}

            className="
            bg-red-600
            hover:bg-red-700
            px-5
            py-3
            rounded-xl
            text-white
            "

          >

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}