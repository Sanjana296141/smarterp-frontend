export default function PurchaseTable({

  purchases,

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

          {purchases.length === 0 ? (

            <tr>

              <td

                colSpan="7"

                className="py-8 text-center text-gray-500"

              >

                No Purchase Vouchers Found

              </td>

            </tr>

          ) : (

            purchases.map((purchase) => (

              <tr

                key={purchase.id}

                onClick={() => onRowClick?.(purchase)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Voucher */}

                <td className="px-6 py-4 text-white">

                  PV{String(purchase.id).padStart(4, "0")}

                </td>

                {/* Debit Ledger */}

                <td className="px-6 py-4 text-white">

                  {purchase.debit_ledger_name || purchase.debit_ledger_id}

                </td>

                {/* Credit Ledger */}

                <td className="px-6 py-4 text-white">

                  {purchase.credit_ledger_name || purchase.credit_ledger_id}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 font-semibold text-green-400">

                  ₹ {Number(purchase.amount).toLocaleString()}

                </td>

                {/* Narration */}

                <td className="px-6 py-4 text-gray-300">

                  {purchase.narration}

                </td>

                {/* Date */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    purchase.created_at

                      ? new Date(purchase.created_at).toLocaleDateString()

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

                      onClick={() => onEdit(purchase)}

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

                      onClick={() => onDelete(purchase)}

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