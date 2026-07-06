export default function PaymentTable({

  payments,

  onEdit,

  onDelete,

  onRowSelect,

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

          {payments.length === 0 ? (

            <tr>

              <td
                colSpan="7"
                className="py-8 text-center text-gray-500"
              >

                No Payment Vouchers Found

              </td>

            </tr>

          ) : (

            payments.map((payment) => (

              <tr

                key={payment.id}

                onClick={() => onRowSelect(payment)}

                className="
                border-t
                border-gray-800
                hover:bg-[#1F2937]
                cursor-pointer
                "

              >

                {/* Voucher */}

                <td className="px-6 py-4 text-white">

                  PV{String(payment.id).padStart(4, "0")}

                </td>

                {/* Debit Ledger */}

                <td className="px-6 py-4 text-white">

                  {payment.debit_ledger_name || payment.debit_ledger_id}

                </td>

                {/* Credit Ledger */}

                <td className="px-6 py-4 text-white">

                  {payment.credit_ledger_name || payment.credit_ledger_id}

                </td>

                {/* Amount */}

                <td className="px-6 py-4 text-red-400 font-semibold">

                  ₹ {Number(payment.amount).toLocaleString()}

                </td>

                {/* Narration */}

                <td className="px-6 py-4 text-gray-300">

                  {payment.narration}

                </td>

                {/* Date */}

                <td className="px-6 py-4 text-gray-300">

                  {

                    payment.created_at

                      ? new Date(payment.created_at).toLocaleDateString()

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

                      onClick={() => onEdit(payment)}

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

                      onClick={() => onDelete(payment)}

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