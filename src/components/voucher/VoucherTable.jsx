export default function VoucherTable({

  data,

  columns,

  onEdit,

  onDelete,

  onRowClick,

}) {

  return (

    <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">

      <table className="w-full text-white">

        <thead>

          <tr className="border-b border-gray-700">

            {columns.map((column) => (

              <th

                key={column.key}

                className="px-5 py-4 text-left"

              >

                {column.label}

              </th>

            ))}

            <th className="px-5 py-4 text-center">

              Actions

            </th>

          </tr>

        </thead>

        <tbody>

          {data.length === 0 ? (

            <tr>

              <td

                colSpan={columns.length + 1}

                className="py-16 text-center text-gray-400"

              >

                <div className="flex flex-col items-center">

                  <div className="text-6xl">

                    📄

                  </div>

                  <h2 className="mt-4 text-2xl">

                    No Voucher Found

                  </h2>

                </div>

              </td>

            </tr>

          ) : (

            data.map((item) => (

              <tr

                key={item.id}

                onClick={() => onRowClick(item)}

                className="border-b border-gray-800 hover:bg-[#1F2937] cursor-pointer"

              >

                {columns.map((column) => (

                  <td

                    key={column.key}

                    className="px-5 py-4"

                  >

                    {item[column.key]}

                  </td>

                ))}

                <td

                  className="px-5 py-4 text-center"

                  onClick={(e) => e.stopPropagation()}

                >

                  <button

                    onClick={() => onEdit(item)}

                    className="mr-5 text-blue-400 hover:text-blue-300"

                  >

                    Edit

                  </button>

                  <button

                    onClick={() => onDelete(item)}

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