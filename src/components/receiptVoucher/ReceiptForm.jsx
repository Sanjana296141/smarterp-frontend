import { useEffect, useState } from "react";

export default function ReceiptForm({

  open,
  receipt,
  ledgers = [],
  onClose,
  onSave,

}) {

  const [formData, setFormData] = useState({

    amount: "",
    narration: "",
    debit_ledger_id: "",
    credit_ledger_id: "",

  });

  useEffect(() => {

    if (receipt) {

      setFormData({

        amount: receipt.amount,
        narration: receipt.narration,
        debit_ledger_id: receipt.debit_ledger_id || "",
        credit_ledger_id: receipt.credit_ledger_id || "",

      });

    } else {

      setFormData({

        amount: "",
        narration: "",
        debit_ledger_id: "",
        credit_ledger_id: "",

      });

    }

  }, [receipt]);

  if (!open) return null;

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.debit_ledger_id) {

      alert("Please select Debit Ledger");

      return;

    }

    if (!formData.credit_ledger_id) {

      alert("Please select Credit Ledger");

      return;

    }

    onSave({

      amount: Number(formData.amount),

      narration: formData.narration,

      debit_ledger_id: Number(formData.debit_ledger_id),

      credit_ledger_id: Number(formData.credit_ledger_id),

    });

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[550px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <h2 className="text-3xl font-bold text-white">

          {receipt ? "Edit Receipt" : "Create Receipt"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* Debit Ledger */}

          <div>

            <label className="text-gray-300">

              Debit Ledger

            </label>

            <select

              value={formData.debit_ledger_id}

              onChange={(e) =>

                setFormData({

                  ...formData,

                  debit_ledger_id: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            >

              <option value="">

                Select Debit Ledger

              </option>

              {ledgers.map((ledger) => (

                <option
                  key={ledger.id}
                  value={ledger.id}
                >

                  {ledger.name}

                </option>

              ))}

            </select>

          </div>

          {/* Credit Ledger */}

          <div>

            <label className="text-gray-300">

              Credit Ledger

            </label>

            <select

              value={formData.credit_ledger_id}

              onChange={(e) =>

                setFormData({

                  ...formData,

                  credit_ledger_id: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            >

              <option value="">

                Select Credit Ledger

              </option>

              {ledgers.map((ledger) => (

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

              onChange={(e) =>

                setFormData({

                  ...formData,

                  amount: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            />

          </div>

          {/* Narration */}

          <div>

            <label className="text-gray-300">

              Narration

            </label>

            <textarea

              rows={4}

              value={formData.narration}

              onChange={(e) =>

                setFormData({

                  ...formData,

                  narration: e.target.value,

                })

              }

              className="w-full mt-2 rounded-xl bg-[#1F2937] p-3 text-white"

            />

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4">

            <button

              type="button"

              onClick={onClose}

              className="bg-gray-700 px-5 py-3 rounded-xl text-white"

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