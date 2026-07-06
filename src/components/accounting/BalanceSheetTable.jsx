export default function BalanceSheetTable({ report }) {

  const assets = report.assets || [];

  const liabilities = report.liabilities || [];

  const maxRows = Math.max(
    assets.length,
    liabilities.length
  );

  return (

    <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">

      <table className="w-full">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-left text-gray-300">

              Assets

            </th>

            <th className="px-6 py-4 text-right text-gray-300">

              Amount

            </th>

            <th className="px-6 py-4 text-left text-gray-300">

              Liabilities

            </th>

            <th className="px-6 py-4 text-right text-gray-300">

              Amount

            </th>

          </tr>

        </thead>

        <tbody>

          {

            maxRows === 0 ?

            (

              <tr>

                <td

                  colSpan="4"

                  className="text-center py-12 text-gray-500"

                >

                  No Balance Sheet Generated

                </td>

              </tr>

            )

            :

            [...Array(maxRows)].map((_, index) => (

              <tr

                key={index}

                className="border-t border-gray-800"

              >

                {/* Assets */}

                <td className="px-6 py-4 text-white">

                  {assets[index]?.ledger || "-"}

                </td>

                <td className="px-6 py-4 text-green-400 text-right">

                  {

                    assets[index]

                    ?

                    `₹ ${Number(

                      assets[index].amount

                    ).toLocaleString()}`

                    :

                    "-"

                  }

                </td>

                {/* Liabilities */}

                <td className="px-6 py-4 text-white">

                  {liabilities[index]?.ledger || "-"}

                </td>

                <td className="px-6 py-4 text-red-400 text-right">

                  {

                    liabilities[index]

                    ?

                    `₹ ${Number(

                      liabilities[index].amount

                    ).toLocaleString()}`

                    :

                    "-"

                  }

                </td>

              </tr>

            ))

          }

        </tbody>

        {

          maxRows > 0 &&

          <tfoot>

            <tr className="border-t-2 border-white">

              <td className="px-6 py-4 font-bold text-white">

                Total Assets

              </td>

              <td className="px-6 py-4 text-right font-bold text-green-400">

                ₹ {Number(

                  report.total_assets

                ).toLocaleString()}

              </td>

              <td className="px-6 py-4 font-bold text-white">

                Total Liabilities

              </td>

              <td className="px-6 py-4 text-right font-bold text-red-400">

                ₹ {Number(

                  report.total_liabilities

                ).toLocaleString()}

              </td>

            </tr>

          </tfoot>

        }

      </table>

    </div>

  );

}