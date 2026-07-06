export default function SalesTable({

  sales,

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

            <th className="px-6 py-4 text-gray-300">
              Date
            </th>

            <th className="px-6 py-4 text-center text-gray-300">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {sales.length === 0 ? (

            <tr>

              <td
                colSpan="7"
                className="py-8 text-center text-gray-500"
              >

                No Sales Vouchers Found

              </td>

            </tr>

          ) : (

            sales.map((sale) => (

              <tr

                key={sale.id}

                onClick={() => onRowClick?.(sale)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Voucher */}

                <td className="px-6 py-4 text-white">

                  SV{String(sale.id).padStart(4, "0")}

                </td>

                {/* Debit Ledger */}

                <td className="px-6 py-4 text-white">

                  {sale.debit_ledger_name || sale.debit_ledger_id}

                </td>

                {/* Credit Ledger */}

                <td className="px-6 py-4 text-white">

                  {sale.credit_ledger_name || sale.credit_ledger_id}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 text-green-400 font-semibold">

                  ₹ {Number(sale.amount).toLocaleString()}

                </td>

                {/* Narration */}

                <td className="px-6 py-4 text-gray-300">

                  {sale.narration}

                </td>

                {/* Date */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    sale.created_at

                      ? new Date(sale.created_at).toLocaleDateString()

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

                      onClick={() => onEdit(sale)}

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

                      onClick={() => onDelete(sale)}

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