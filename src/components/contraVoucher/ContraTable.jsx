export default function ContraTable({

  contras,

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

              Voucher

            </th>

            <th className="px-6 py-4 text-gray-300">

              From Ledger

            </th>

            <th className="px-6 py-4 text-gray-300">

              To Ledger

            </th>

            <th className="px-6 py-4 text-gray-300">

              Amount

            </th>

            <th className="px-6 py-4 text-gray-300">

              Narration

            </th>

            <th className="px-6 py-4 text-center text-gray-300">

              Actions

            </th>

          </tr>

        </thead>

        <tbody>

          {contras.length === 0 ? (

            <tr>

              <td

                colSpan="6"

                className="text-center py-8 text-gray-500"

              >

                No Contra Vouchers Found

              </td>

            </tr>

          ) : (

            contras.map((contra) => (

              <tr

key={contra.id}

onClick={() => onRowClick(contra)}

className="

border-t

border-gray-800

hover:bg-[#1F2937]

cursor-pointer

"

>

                {/* Voucher */}

                <td className="px-6 py-4 text-white">

                  CV{String(contra.id).padStart(4, "0")}

                </td>

                {/* From Ledger */}

                <td className="px-6 py-4 text-white">

                  {contra.from_ledger_name || contra.from_ledger_id}

                </td>

                {/* To Ledger */}

                <td className="px-6 py-4 text-white">

                  {contra.to_ledger_name || contra.to_ledger_id}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 text-green-400 font-semibold">

                  ₹ {Number(contra.amount).toLocaleString()}

                </td>

                {/* Narration */}

                <td className="px-6 py-4 text-gray-300">

                  {contra.narration}

                </td>

                {/* Actions */}

                <td

                     className="px-6 py-4"

                     onClick={(e) => e.stopPropagation()}

                >

                  <div className="flex justify-center gap-3">

                    <button

                      onClick={() => onEdit(contra)}

                      className="rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2 text-white"

                    >

                      Edit

                    </button>

                    <button

                      onClick={() => onDelete(contra)}

                      className="rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 text-white"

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