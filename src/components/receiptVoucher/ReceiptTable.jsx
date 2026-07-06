export default function ReceiptTable({

    receipts,

    onEdit,

    onDelete,

    onRowClick,

    setSelectedRow,

}) {

  return (

    <div className="mt-10 overflow-x-auto">

      <table className="w-full text-white">

        <thead>

          <tr className="border-b border-gray-700">

            <th className="text-left py-4">
              Debit Ledger
            </th>

            <th className="text-left py-4">
              Credit Ledger
            </th>

            <th className="text-left">
              Amount
            </th>

            <th className="text-left">
              Date
            </th>

            <th className="text-left">
              Narration
            </th>

            <th className="text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {receipts.length === 0 ? (

            <tr>

              <td

                colSpan="6"

                className="py-12 text-center text-gray-500"

              >

                <div className="flex flex-col items-center py-10">

                  <div className="text-6xl">

                    💰

                  </div>

                  <h2 className="mt-4 text-xl text-gray-400">

                    No Receipt Voucher Found

                  </h2>

                </div>

              </td>

            </tr>

          ) : (

            receipts.map((receipt) => (

              <tr

                key={receipt.id}

                onClick={() => {

                  setSelectedRow?.(receipt);

                  onRowClick?.(receipt);

                }}

                className="

                border-b

                border-gray-800

                hover:bg-[#1F2937]

                cursor-pointer

                "

              >

                {/* Debit Ledger */}

                <td className="py-4">

                  {receipt.debit_ledger_name || receipt.debit_ledger_id}

                </td>

                {/* Credit Ledger */}

                <td>

                  {receipt.credit_ledger_name || receipt.credit_ledger_id}

                </td>

                {/* Amount */}

                <td>

                  ₹ {Number(receipt.amount).toLocaleString()}

                </td>

                {/* Date */}

                <td>

                  {

                    receipt.created_at

                      ? new Date(receipt.created_at).toLocaleDateString()

                      : "-"

                  }

                </td>

                {/* Narration */}

                <td>

                  {receipt.narration}

                </td>

                {/* Actions */}

                <td

                  className="text-center"

                  onClick={(e) => e.stopPropagation()}

                >

                  <button

                    onClick={() => onEdit(receipt)}

                    className="mr-5 text-blue-400 hover:text-blue-300"

                  >

                    Edit

                  </button>

                  <button

                    onClick={() => onDelete(receipt)}

                    className="text-red-400 hover:text-red-300"

                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}