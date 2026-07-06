export default function UnitTable({

  units,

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

              Unit No

            </th>

            <th className="px-6 py-4 text-gray-300">

              Unit Name

            </th>

            <th className="px-6 py-4 text-gray-300">

              Symbol

            </th>

            <th className="px-6 py-4 text-gray-300">

              Description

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

          {units.length === 0 ? (

            <tr>

              <td

                colSpan="6"

                className="py-10 text-center text-gray-500"

              >

                No Units Found

              </td>

            </tr>

          ) : (

            units.map((unit) => (

              <tr

                key={unit.id}

                onClick={() => onRowClick(unit)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Unit Number */}

                <td className="px-6 py-4 text-white font-semibold">

                  UN{String(unit.id).padStart(4, "0")}

                </td>

                {/* Name */}

                <td className="px-6 py-4 text-white">

                  {unit.name}

                </td>

                {/* Symbol */}

                <td className="px-6 py-4">

                  <span
                    className="
                    bg-blue-600
                    px-3
                    py-1
                    rounded-full
                    text-white
                    text-sm
                    "
                  >

                    {unit.symbol}

                  </span>

                </td>

                {/* Description */}

                <td className="px-6 py-4 text-gray-300">

                  {unit.description || "-"}

                </td>

                {/* Created */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    unit.created_at

                      ? new Date(

                          unit.created_at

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

                      onClick={()=>onEdit(unit)}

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

                      onClick={()=>onDelete(unit)}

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