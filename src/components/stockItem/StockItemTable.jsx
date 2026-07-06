export default function StockItemTable({

  items,

  onEdit,

  onDelete,

}) {

  return (

    <div className="mt-10 overflow-x-auto">

      <table className="w-full text-white">

        <thead>

          <tr className="border-b border-gray-700">

            <th className="text-left py-4">

              Item Name

            </th>

            <th>

              Unit

            </th>

            <th>

              Opening Qty

            </th>

            <th>

              Opening Rate

            </th>

            <th className="text-center">

              Actions

            </th>

          </tr>

        </thead>

        <tbody>

          {items.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="text-center py-12 text-gray-500"
              >

                No Stock Items Found

              </td>

            </tr>

          ) : (

            items.map((item) => (

              <tr
                key={item.id}
                className="border-b border-gray-800 hover:bg-[#1F2937]"
              >

                <td className="py-4">

                  {item.name}

                </td>

                <td>

                  {item.unit}

                </td>

                <td>

                  {item.opening_quantity}

                </td>

                <td>

                  ₹{item.opening_rate}

                </td>

                <td className="text-center">

                  <button

                    onClick={() => onEdit(item)}

                    className="mr-5 text-blue-400"

                  >

                    Edit

                  </button>

                  <button

                    onClick={() => onDelete(item)}

                    className="text-red-400"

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