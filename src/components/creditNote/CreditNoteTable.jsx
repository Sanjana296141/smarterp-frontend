export default function CreditNoteTable({

  notes,

  onEdit,

  onDelete,

  onRowClick,

}) {

  return (

    <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">

      <table className="w-full text-left">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-gray-300">

              Credit Note

            </th>

            <th className="px-6 py-4 text-gray-300">

              Customer

            </th>

            <th className="px-6 py-4 text-gray-300">

              Amount

            </th>

            <th className="px-6 py-4 text-gray-300">

              Reason

            </th>

            <th className="px-6 py-4 text-gray-300">

              Status

            </th>

            <th className="px-6 py-4 text-gray-300">

              Date

            </th>

            <th className="px-6 py-4 text-center text-gray-300">

              Actions

            </th>

          </tr>

        </thead>

        <tbody>

          {notes.length === 0 ? (

            <tr>

              <td

                colSpan="7"

                className="py-10 text-center text-gray-500"

              >

                No Credit Notes Found

              </td>

            </tr>

          ) : (

            notes.map((note) => (

              <tr

                key={note.id}

                onClick={() => onRowClick(note)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Credit Note */}

                <td className="px-6 py-4 text-white font-semibold">

                  CN{String(note.id).padStart(4, "0")}

                </td>

                {/* Customer */}

                <td className="px-6 py-4 text-white">

                  {note.ledger_name}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 text-green-400 font-semibold">

                  ₹ {Number(note.amount).toLocaleString()}

                </td>

                {/* Reason */}

                <td className="px-6 py-4 text-gray-300">

                  {note.reason}

                </td>

                {/* Status */}

                <td className="px-6 py-4">

                  <span

                    className={`
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      ${
                        note.status === "Approved"
                          ? "bg-green-600 text-white"
                          : note.status === "Draft"
                          ? "bg-yellow-500 text-black"
                          : "bg-red-600 text-white"
                      }
                    `}

                  >

                    {note.status}

                  </span>

                </td>

                {/* Date */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    note.created_at

                      ? new Date(

                          note.created_at

                        ).toLocaleDateString()

                      : "-"

                  }

                </td>

                {/* Actions */}

                <td

                  className="px-6 py-4"

                  onClick={(e)=>e.stopPropagation()}

                >

                  <div className="flex justify-center gap-3">

                    <button

                      onClick={()=>onEdit(note)}

                      className="
                      bg-blue-600
                      hover:bg-blue-700
                      px-4
                      py-2
                      rounded-lg
                      text-white
                      "

                    >

                      Edit

                    </button>

                    <button

                      onClick={()=>onDelete(note)}

                      className="
                      bg-red-600
                      hover:bg-red-700
                      px-4
                      py-2
                      rounded-lg
                      text-white
                      "

                    >

                      Delete

                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}