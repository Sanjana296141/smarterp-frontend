import { useEffect, useState } from "react";

export default function UnitForm({

  open,

  unit,

  onClose,

  onSave,

}) {

  const [formData, setFormData] = useState({

    name: "",

    symbol: "",

    description: "",

  });

  useEffect(() => {

    if (unit) {

      setFormData({

        name: unit.name,

        symbol: unit.symbol,

        description: unit.description,

      });

    }

    else {

      setFormData({

        name: "",

        symbol: "",

        description: "",

      });

    }

  }, [unit]);

  if (!open) return null;

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.name.trim()) {

      alert("Unit Name is required.");

      return;

    }

    if (!formData.symbol.trim()) {

      alert("Unit Symbol is required.");

      return;

    }

    onSave(formData);

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[600px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <h2 className="text-3xl font-bold text-white">

          {unit ? "Edit Unit" : "Create Unit"}

        </h2>

        <form

          onSubmit={handleSubmit}

          className="mt-8 space-y-5"

        >

          {/* Unit Name */}

          <div>

            <label className="text-gray-300">

              Unit Name

            </label>

            <input

              type="text"

              value={formData.name}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  name: e.target.value,

                })

              }

              placeholder="Pieces"

              className="
              w-full
              mt-2
              rounded-xl
              bg-[#1F2937]
              p-3
              text-white
              outline-none
              "

            />

          </div>

          {/* Symbol */}

          <div>

            <label className="text-gray-300">

              Symbol

            </label>

            <input

              type="text"

              value={formData.symbol}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  symbol: e.target.value,

                })

              }

              placeholder="pcs"

              className="
              w-full
              mt-2
              rounded-xl
              bg-[#1F2937]
              p-3
              text-white
              outline-none
              "

            />

          </div>

          {/* Description */}

          <div>

            <label className="text-gray-300">

              Description

            </label>

            <textarea

              rows="4"

              value={formData.description}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  description: e.target.value,

                })

              }

              placeholder="Individual pieces"

              className="
              w-full
              mt-2
              rounded-xl
              bg-[#1F2937]
              p-3
              text-white
              outline-none
              "

            />

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4">

            <button

              type="button"

              onClick={onClose}

              className="
              bg-gray-700
              hover:bg-gray-600
              px-5
              py-3
              rounded-xl
              text-white
              "

            >

              Cancel

            </button>

            <button

              type="submit"

              className="
              bg-blue-600
              hover:bg-blue-700
              px-5
              py-3
              rounded-xl
              text-white
              "

            >

              Save

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}