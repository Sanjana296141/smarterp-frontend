import { useEffect, useState } from "react";

export default function StockGroupForm({

  open,

  onClose,

  onSave,

  group,

}) {

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  useEffect(() => {

    if (group) {

      setName(group.name);

      setDescription(group.description);

    } else {

      setName("");

      setDescription("");

    }

  }, [group]);

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="w-[500px] rounded-2xl bg-[#111827] p-8 border border-white/10">

        <h2 className="text-2xl font-bold text-white">

          {group ? "Edit Stock Group" : "Create Stock Group"}

        </h2>

        <div className="mt-8 space-y-5">

          {/* Group Name */}

          <div>

            <label className="block text-gray-300 mb-2">

              Group Name

            </label>

            <input

              value={name}

              onChange={(e) => setName(e.target.value)}

              placeholder="Enter Group Name"

              className="
              w-full
              rounded-xl
              bg-[#1F2937]
              border
              border-gray-700
              p-4
              text-white
              outline-none
              "

            />

          </div>

          {/* Description */}

          <div>

            <label className="block text-gray-300 mb-2">

              Description

            </label>

            <textarea

              rows={4}

              value={description}

              onChange={(e) =>

                setDescription(e.target.value)

              }

              placeholder="Description"

              className="
              w-full
              rounded-xl
              bg-[#1F2937]
              border
              border-gray-700
              p-4
              text-white
              outline-none
              "

            />

          </div>

        </div>

        <div className="mt-8 flex justify-end gap-4">

          <button

            onClick={onClose}

            className="
            rounded-xl
            bg-gray-600
            px-6
            py-3
            text-white
            "

          >

            Cancel

          </button>

          <button

            onClick={() =>

              onSave({

                name,

                description,

              })

            }

            className="
            rounded-xl
            bg-blue-600
            px-6
            py-3
            text-white
            "

          >

            Save

          </button>

        </div>

      </div>

    </div>

  );

}