export default function BankBookTable({ report }) {

  const transactions = report.bank_book || [];

  return (

    <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">

      <table className="w-full">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-left text-gray-300">

              Type

            </th>

            <th className="px-6 py-4 text-left text-gray-300">

              Narration

            </th>

            <th className="px-6 py-4 text-right text-gray-300">

              Receipt

            </th>

            <th className="px-6 py-4 text-right text-gray-300">

              Payment

            </th>

          </tr>

        </thead>

        <tbody>

          {

            transactions.length === 0 ?

            (

              <tr>

                <td

                  colSpan="4"

                  className="text-center py-12 text-gray-500"

                >

                  No Bank Book Generated

                </td>

              </tr>

            )

            :

            transactions.map((item, index) => (

              <tr

                key={index}

                className="border-t border-gray-800"

              >

                <td className="px-6 py-4 text-white">

                  {item.type}

                </td>

                <td className="px-6 py-4 text-white">

                  {item.narration}

                </td>

                <td className="px-6 py-4 text-right text-green-400">

                  {

                    item.type === "Receipt"

                    ? `₹ ${Number(item.amount).toLocaleString()}`

                    : "-"

                  }

                </td>

                <td className="px-6 py-4 text-right text-red-400">

                  {

                    item.type === "Payment"

                    ? `₹ ${Number(item.amount).toLocaleString()}`

                    : "-"

                  }

                </td>

              </tr>

            ))

          }

        </tbody>

        {

          transactions.length > 0 &&

          <tfoot>

            <tr className="border-t-2 border-white">

              <td

                colSpan="2"

                className="px-6 py-4 font-bold text-white"

              >

                Closing Bank Balance

              </td>

              <td

                colSpan="2"

                className="px-6 py-4 text-right font-bold text-blue-400"

              >

                ₹ {Number(report.closing_bank_balance).toLocaleString()}

              </td>

            </tr>

          </tfoot>

        }

      </table>

    </div>

  );

}