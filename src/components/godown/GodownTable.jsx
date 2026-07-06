export default function GodownTable({

  godowns,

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
              Godown No
            </th>

            <th className="px-6 py-4 text-gray-300">
              Name
            </th>

            <th className="px-6 py-4 text-gray-300">
              Location
            </th>

            <th className="px-6 py-4 text-gray-300">
              Manager
            </th>

            <th className="px-6 py-4 text-gray-300">
              Contact
            </th>

            <th className="px-6 py-4 text-gray-300">
              Created
            </th>

            <th className="px-6 py-4 text-center text-gray-300">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {godowns.length === 0 ? (

            <tr>

              <td
                colSpan="7"
                className="py-10 text-center text-gray-500"
              >

                No Godowns Found

              </td>

            </tr>

          ) : (

            godowns.map((godown) => (

              <tr

                key={godown.id}

                onClick={() => onRowClick(godown)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Godown Number */}

                <td className="px-6 py-4 text-white font-semibold">

                  GD{String(godown.id).padStart(4, "0")}

                </td>

                {/* Name */}

                <td className="px-6 py-4 text-white">

                  {godown.name}

                </td>

                {/* Location */}

                <td className="px-6 py-4 text-gray-300">

                  {godown.location}

                </td>

                {/* Manager */}

                <td className="px-6 py-4 text-gray-300">

                  {godown.manager}

                </td>

                {/* Contact */}

                <td className="px-6 py-4 text-gray-300">

                  {godown.contact}

                </td>

                {/* Created */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    godown.created_at

                      ? new Date(

                          godown.created_at

                        ).toLocaleDateString()

                      : "-"

                  }

                </td>

                {/* Actions */}

                <td

                  className="px-6 py-4"

                  onClick={(e) => e.stopPropagation()}

                >

                  <div className="flex justify-center gap-3">

                    <button

                      onClick={() => onEdit(godown)}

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

                      onClick={() => onDelete(godown)}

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