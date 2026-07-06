import { useEffect, useState } from "react";

export default function CreditNoteForm({

  open,

  note,

  ledgers = [],

  onClose,

  onSave,

}) {

  const [formData, setFormData] = useState({

    ledger_id: "",

    amount: "",

    reason: "Sales Return",

    reference_invoice: "",

    status: "Approved",

    narration: "",

  });

  useEffect(() => {

    if (note) {

      setFormData({

        ledger_id: note.ledger_id,

        amount: note.amount,

        reason: note.reason,

        reference_invoice: note.reference_invoice,

        status: note.status,

        narration: note.narration,

      });

    }

    else {

      setFormData({

        ledger_id: "",

        amount: "",

        reason: "Sales Return",

        reference_invoice: "",

        status: "Approved",

        narration: "",

      });

    }

  }, [note]);

  if (!open) return null;

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.ledger_id) {

      alert("Please select a Customer Ledger.");

      return;

    }

    if (!formData.amount || Number(formData.amount) <= 0) {

      alert("Please enter a valid Amount.");

      return;

    }

    onSave({

      ledger_id: Number(formData.ledger_id),

      amount: Number(formData.amount),

      reason: formData.reason,

      reference_invoice: formData.reference_invoice,

      status: formData.status,

      narration: formData.narration,

    });

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[650px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <h2 className="text-3xl font-bold text-white">

          {note ? "Edit Credit Note" : "Create Credit Note"}

        </h2>

        <form

          onSubmit={handleSubmit}

          className="mt-8 space-y-5"

        >

          {/* Customer Ledger */}

          <div>

            <label className="text-gray-300">

              Customer Ledger

            </label>

            <select

              value={formData.ledger_id}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  ledger_id: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            >

              <option value="">

                Select Customer Ledger

              </option>

              {ledgers.map((ledger)=>(

                <option

                  key={ledger.id}

                  value={ledger.id}

                >

                  {ledger.name}

                </option>

              ))}

            </select>

          </div>

          {/* Amount */}

          <div>

            <label className="text-gray-300">

              Amount

            </label>

            <input

              type="number"

              value={formData.amount}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  amount: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            />

          </div>

          {/* Reason */}

          <div>

            <label className="text-gray-300">

              Reason

            </label>

            <select

              value={formData.reason}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  reason: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            >

              <option>Sales Return</option>

              <option>Customer Discount</option>

              <option>Rate Difference</option>

              <option>Damaged Goods</option>

              <option>Customer Adjustment</option>

              <option>Other</option>

            </select>

          </div>

          {/* Reference Invoice */}

          <div>

            <label className="text-gray-300">

              Reference Invoice

            </label>

            <input

              type="text"

              value={formData.reference_invoice}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  reference_invoice: e.target.value,

                })

              }

              placeholder="SAL-1001"

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            />

          </div>

          {/* Status */}

          <div>

            <label className="text-gray-300">

              Status

            </label>

            <select

              value={formData.status}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  status: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            >

              <option>Approved</option>

              <option>Draft</option>

              <option>Cancelled</option>

            </select>

          </div>

          {/* Narration */}

          <div>

            <label className="text-gray-300">

              Narration

            </label>

            <textarea

              rows="4"

              value={formData.narration}

              onChange={(e)=>

                setFormData({

                  ...formData,

                  narration: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            />

          </div>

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