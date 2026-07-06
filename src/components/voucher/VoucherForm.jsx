import { useEffect, useState } from "react";

export default function VoucherForm({

  open,

  title,

  fields,

  data,

  options = {},

  onSave,

  onClose,

}) {

  const [formData, setFormData] = useState({});

  useEffect(() => {

    if (data) {

      setFormData(data);

    } else {

      const initial = {};

      fields.forEach((field) => {

        initial[field.name] = "";

      });

      setFormData(initial);

    }

  }, [data, fields]);

  if (!open) return null;

  const handleChange = (name, value) => {

    setFormData((prev) => ({

      ...prev,

      [name]: value,

    }));

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onSave(formData);

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="w-[650px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold text-white">

            {title}

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        <form

          onSubmit={handleSubmit}

          className="mt-8 space-y-6"

        >

          {fields.map((field) => (

            <div key={field.name}>

              <label className="text-gray-300">

                {field.label}

              </label>

              {/* TEXT */}

              {field.type === "text" && (

                <input

                  type="text"

                  value={formData[field.name] || ""}

                  onChange={(e) =>

                    handleChange(

                      field.name,

                      e.target.value

                    )

                  }

                  className="w-full mt-2 rounded-xl bg-[#1F2937] border border-gray-700 p-3 text-white"

                />

              )}

              {/* NUMBER */}

              {field.type === "number" && (

                <input

                  type="number"

                  value={formData[field.name] || ""}

                  onChange={(e) =>

                    handleChange(

                      field.name,

                      Number(e.target.value)

                    )

                  }

                  className="w-full mt-2 rounded-xl bg-[#1F2937] border border-gray-700 p-3 text-white"

                />

              )}

              {/* TEXTAREA */}

              {field.type === "textarea" && (

                <textarea

                  rows={4}

                  value={formData[field.name] || ""}

                  onChange={(e) =>

                    handleChange(

                      field.name,

                      e.target.value

                    )

                  }

                  className="w-full mt-2 rounded-xl bg-[#1F2937] border border-gray-700 p-3 text-white"

                />

              )}

              {/* SELECT */}

              {field.type === "select" && (

                <select

                  value={formData[field.name] || ""}

                  onChange={(e) =>

                    handleChange(

                      field.name,

                      Number(e.target.value)

                    )

                  }

                  className="w-full mt-2 rounded-xl bg-[#1F2937] border border-gray-700 p-3 text-white"

                >

                  <option value="">

                    Select {field.label}

                  </option>

                  {(options[field.name] || []).map((item) => (

                    <option

                      key={item.id}

                      value={item.id}

                    >

                      {item.name}

                    </option>

                  ))}

                </select>

              )}

            </div>

          ))}

          <div className="flex justify-end gap-4 pt-4">

            <button

              type="button"

              onClick={onClose}

              className="rounded-xl bg-gray-700 px-6 py-3 text-white"

            >

              Cancel

            </button>

            <button

              type="submit"

              className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"

            >

              Save

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}