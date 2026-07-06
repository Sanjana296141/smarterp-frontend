import { useEffect, useState } from "react";

export default function PurchaseForm({

  open,
  purchase,
  ledgers = [],
  onClose,
  onSave,

}) {

  const [formData, setFormData] = useState({

    debit_ledger_id: "",
    credit_ledger_id: "",
    amount: "",
    narration: "",

  });

  useEffect(() => {

    if (purchase) {

      setFormData({

        debit_ledger_id: purchase.debit_ledger_id || "",
        credit_ledger_id: purchase.credit_ledger_id || "",
        amount: purchase.amount,
        narration: purchase.narration,

      });

    } else {

      setFormData({

        debit_ledger_id: "",
        credit_ledger_id: "",
        amount: "",
        narration: "",

      });

    }

  }, [purchase]);

  if (!open) return null;

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.debit_ledger_id) {

      alert("Please select Debit Ledger.");

      return;

    }

    if (!formData.credit_ledger_id) {

      alert("Please select Credit Ledger.");

      return;

    }

    if (!formData.amount || Number(formData.amount) <= 0) {

      alert("Please enter a valid Amount.");

      return;

    }

    onSave({

      debit_ledger_id: Number(formData.debit_ledger_id),

      credit_ledger_id: Number(formData.credit_ledger_id),

      amount: Number(formData.amount),

      narration: formData.narration,

    });

  };

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[600px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        <h2 className="text-3xl font-bold text-white">

          {purchase ? "Edit Purchase Voucher" : "Create Purchase Voucher"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* Debit Ledger */}

          <div>

            <label className="text-gray-300">

              Debit Ledger (Purchase / Expense)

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

              Credit Ledger (Supplier / Cash / Bank)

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