export default function ProfitLossTable({ report }) {

  return (

    <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">

      <table className="w-full">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-left text-gray-300">

              Particular

            </th>

            <th className="px-6 py-4 text-left text-gray-300">

              Amount

            </th>

          </tr>

        </thead>

        <tbody>

          <tr className="border-t border-gray-800">

            <td className="px-6 py-4 text-white">

              Sales

            </td>

            <td className="px-6 py-4 text-green-400">

              ₹ {Number(report.total_sales).toLocaleString()}

            </td>

          </tr>

          <tr className="border-t border-gray-800">

            <td className="px-6 py-4 text-white">

              Purchase

            </td>

            <td className="px-6 py-4 text-red-400">

              ₹ {Number(report.total_purchase).toLocaleString()}

            </td>

          </tr>

          <tr className="border-t border-gray-800 font-bold">

            <td className="px-6 py-4 text-white">

              Net Profit

            </td>

            <td className="px-6 py-4 text-blue-400">

              ₹ {Number(report.profit).toLocaleString()}

            </td>

          </tr>

        </tbody>

      </table>

    </div>

  );

}