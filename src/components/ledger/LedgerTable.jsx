export default function LedgerTable({

  ledgers,

  onEdit,

  onDelete,

}) {

  return (

    <table className="w-full mt-8 text-white">

      <thead>

        <tr className="border-b border-gray-700">

          <th className="text-left py-3">Name</th>

          <th className="text-left">Type</th>

          <th className="text-left">Opening Balance</th>

          <th className="text-center">Actions</th>

        </tr>

      </thead>

      <tbody>

        {ledgers.length === 0 && (

  <tr>

    <td
      colSpan="4"
      className="text-center py-10 text-gray-500"
    >
      No Ledgers Found
    </td>

  </tr>

)}


        {ledgers.map((ledger) => (

          <tr
            key={ledger.id}
            className="border-b border-gray-800"
          >

            <td className="py-4">

              {ledger.name}

            </td>

            <td>

              {ledger.ledger_type}

            </td>

            <td>

              ₹ {ledger.opening_balance}

            </td>

            <td className="text-center">

              <button
                onClick={() => onEdit(ledger)}
                className="mr-4 text-blue-400"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(ledger)}
                className="text-red-400"
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );

}