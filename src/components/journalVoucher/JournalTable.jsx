export default function JournalTable({

  journals,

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

              Debit Ledger

            </th>

            <th className="px-6 py-4 text-gray-300">

              Credit Ledger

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

          {journals.length === 0 ? (

            <tr>

              <td

                colSpan="6"

                className="text-center py-8 text-gray-500"

              >

                No Journal Vouchers Found

              </td>

            </tr>

          ) : (

            journals.map((journal) => (

              <tr

  key={journal.id}

  onClick={() => onRowClick?.(journal)}

  className="border-t border-gray-800 hover:bg-[#1F2937] cursor-pointer"

>

                {/* Voucher */}

                <td className="px-6 py-4 text-white">

                  JV{String(journal.id).padStart(4, "0")}

                </td>

                {/* Debit Ledger */}

                <td className="px-6 py-4 text-white">

                  {journal.debit_ledger_name ||

                    journal.debit_ledger_id}

                </td>

                {/* Credit Ledger */}

                <td className="px-6 py-4 text-white">

                  {journal.credit_ledger_name ||

                    journal.credit_ledger_id}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 text-green-400 font-semibold">

                  ₹ {Number(journal.amount).toLocaleString()}

                </td>

                {/* Narration */}

                <td className="px-6 py-4 text-gray-300">

                  {journal.narration}

                </td>

                {/* Actions */}

                <td

                  className="px-6 py-4"

                  onClick={(e) => e.stopPropagation()}

                >

                  <div className="flex justify-center gap-3">

                    <button

                      onClick={() => onEdit(journal)}

                      className="

                      rounded-lg

                      bg-blue-600

                      hover:bg-blue-700

                      px-4

                      py-2

                      text-white

                      "

                    >

                      Edit

                    </button>

                    <button

                      onClick={() => onDelete(journal)}

                      className="

                      rounded-lg

                      bg-red-600

                      hover:bg-red-700

                      px-4

                      py-2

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