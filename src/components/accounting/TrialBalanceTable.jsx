export default function TrialBalanceTable({

  rows,

}) {

  return (

    <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">

      <table className="w-full text-left">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-gray-300">

              Ledger

            </th>

            <th className="px-6 py-4 text-gray-300">

              Debit

            </th>

            <th className="px-6 py-4 text-gray-300">

              Credit

            </th>

          </tr>

        </thead>

        <tbody>

          {

            rows.length === 0 ?

            (

              <tr>

                <td

                  colSpan="3"

                  className="py-12 text-center text-gray-500"

                >

                  No Trial Balance Generated

                </td>

              </tr>

            )

            :

            rows.map((row) => (

              <tr

                key={row.ledger_id}

                className="border-t border-gray-800"

              >

                <td className="px-6 py-4 text-white">

                  {row.ledger_name}

                </td>

                <td className="px-6 py-4 text-green-400">

                  ₹{Number(row.debit).toLocaleString()}

                </td>

                <td className="px-6 py-4 text-red-400">

                  ₹{Number(row.credit).toLocaleString()}

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

}