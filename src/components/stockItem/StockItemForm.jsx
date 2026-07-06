import { useEffect, useState } from "react";

export default function StockItemForm({

  open,

  onClose,

  onSave,

  item,

}) {

  const [name, setName] = useState("");

  const [unit, setUnit] = useState("");

  const [openingQuantity, setOpeningQuantity] = useState("");

  const [openingRate, setOpeningRate] = useState("");

  useEffect(() => {

    if (item) {

      setName(item.name);

      setUnit(item.unit);

      setOpeningQuantity(item.opening_quantity);

      setOpeningRate(item.opening_rate);

    }

    else {

      setName("");

      setUnit("");

      setOpeningQuantity("");

      setOpeningRate("");

    }

  }, [item]);

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="w-[550px] rounded-2xl bg-[#111827] p-8 border border-white/10">

        <h2 className="text-3xl font-bold text-white">

          {item ? "Edit Stock Item" : "Create Stock Item"}

        </h2>

        <div className="mt-8 space-y-5">

          {/* Item Name */}

          <div>

            <label className="block text-gray-300 mb-2">

              Item Name

            </label>

            <input

              type="text"

              value={name}

              onChange={(e) => setName(e.target.value)}

              placeholder="Laptop"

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

          {/* Unit */}

          <div>

            <label className="block text-gray-300 mb-2">

              Unit

            </label>

            <select

              value={unit}

              onChange={(e) => setUnit(e.target.value)}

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

            >

              <option value="">Select Unit</option>

              <option value="PCS">PCS</option>

              <option value="BOX">BOX</option>

              <option value="KG">KG</option>

              <option value="LTR">LTR</option>

            </select>

          </div>

          {/* Opening Quantity */}

          <div>

            <label className="block text-gray-300 mb-2">

              Opening Quantity

            </label>

            <input

              type="number"

              value={openingQuantity}

              onChange={(e) =>
                setOpeningQuantity(e.target.value)
              }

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

          {/* Opening Rate */}

          <div>

            <label className="block text-gray-300 mb-2">

              Opening Rate

            </label>

            <input

              type="number"

              value={openingRate}

              onChange={(e) =>
                setOpeningRate(e.target.value)
              }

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

            onClick={() => {

  console.log({
    name,
    unit,
    openingQuantity,
    openingRate,
  });

  onSave({
    name,
    unit,
    opening_quantity: Number(openingQuantity),
    opening_rate: Number(openingRate),
  });

}}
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