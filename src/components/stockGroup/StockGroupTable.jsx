export default function StockGroupTable({

  groups,

  onEdit,

  onDelete,

}) {

  return (

    <div className="mt-10 overflow-x-auto">

      <table className="w-full text-white">

        <thead>

          <tr className="border-b border-gray-700">

            <th className="text-left py-4">Group Name</th>

            <th className="text-left">Description</th>

            <th className="text-center">Actions</th>

          </tr>

        </thead>

        <tbody>

          {groups.length === 0 ? (

            <tr>

              <td
                colSpan="3"
                className="py-12 text-center"
              >

                <div className="flex flex-col items-center">

                  <div className="text-6xl">

                    📦

                  </div>

                  <h2 className="mt-4 text-xl text-gray-400">

                    No Stock Groups Found

                  </h2>

                </div>

              </td>

            </tr>

          ) : (

            groups.map((group) => (

              <tr
                key={group.id}
                className="border-b border-gray-800 hover:bg-[#1F2937] transition"
              >

                <td className="py-4">

                  {group.name}

                </td>

                <td>

                  {group.description}

                </td>

                <td className="text-center">

                  <button

                    onClick={() => onEdit(group)}

                    className="mr-5 text-blue-400 hover:text-blue-300"

                  >

                    Edit

                  </button>

                  <button

                    onClick={() => onDelete(group)}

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