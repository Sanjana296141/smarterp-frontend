export default function DeleteStockGroupModal({

    open,

    group,

    onClose,

    onDelete,

}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="w-[420px] rounded-xl bg-[#111827] p-8 border border-white/10">

                <h2 className="text-2xl font-bold text-white">

                    Delete Stock Group

                </h2>

                <p className="mt-4 text-gray-400">

                    Are you sure you want to delete

                </p>

                <h3 className="mt-2 text-white font-semibold">

                    {group?.name} ?

                </h3>

                <div className="mt-8 flex justify-end gap-4">

                    <button

                        onClick={onClose}

                        className="bg-gray-700 px-5 py-2 rounded-lg text-white"

                    >

                        Cancel

                    </button>

                    <button

                        onClick={() => onDelete(group.id)}

                        className="bg-red-600 px-5 py-2 rounded-lg text-white"

                    >

                        Delete

                    </button>

                </div>

            </div>

        </div>

    );

}