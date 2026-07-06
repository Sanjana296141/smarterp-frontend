import { useEffect, useState } from "react";

export default function GodownForm({

  open,

  godown,

  onClose,

  onSave,

}) {

  const [formData, setFormData] = useState({

    name: "",

    location: "",

    manager: "",

    contact: "",

    description: "",

  });

  useEffect(() => {

    if (godown) {

      setFormData({

        name: godown.name,

        location: godown.location,

        manager: godown.manager,

        contact: godown.contact,

        description: godown.description,

      });

    }

    else {

      setFormData({

        name: "",

        location: "",

        manager: "",

        contact: "",

        description: "",

      });

    }

  }, [godown]);

  if (!open) return null;

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.name.trim()) {

      alert("Godown Name is required.");

      return;

    }

    if (!formData.location.trim()) {

      alert("Location is required.");

      return;

    }

    onSave(formData);

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[650px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <h2 className="text-3xl font-bold text-white">

          {godown ? "Edit Godown" : "Create Godown"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* Godown Name */}

          <div>

            <label className="text-gray-300">

              Godown Name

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

              placeholder="Main Warehouse"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white outline-none"

            />

          </div>

          {/* Location */}

          <div>

            <label className="text-gray-300">

              Location

            </label>

            <input

              type="text"

              value={formData.location}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  location: e.target.value,

                })

              }

              placeholder="Nashik"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white outline-none"

            />

          </div>

          {/* Manager */}

          <div>

            <label className="text-gray-300">

              Manager

            </label>

            <input

              type="text"

              value={formData.manager}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  manager: e.target.value,

                })

              }

              placeholder="Rahul Sharma"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white outline-none"

            />

          </div>

          {/* Contact */}

          <div>

            <label className="text-gray-300">

              Contact Number

            </label>

            <input

              type="text"

              value={formData.contact}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  contact: e.target.value,

                })

              }

              placeholder="9876543210"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white outline-none"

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

              placeholder="Central warehouse for finished goods"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white outline-none"

            />

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4">

            <button

              type="button"

              onClick={onClose}

              className="bg-gray-700 hover:bg-gray-600 px-5 py-3 rounded-xl text-white"

            >

              Cancel

            </button>

            <button

              type="submit"

              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white"

            >

              Save

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}