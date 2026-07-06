import { useState, useEffect } from "react";

export default function LedgerForm({
  open,
  onClose,
  onSave,
  ledger,
}) {

  const [name, setName] = useState("");

  const [ledgerType, setLedgerType] = useState("Customer");

  const [openingBalance, setOpeningBalance] = useState("");

  useEffect(() => {

    if (ledger) {

      setName(ledger.name);

      setLedgerType(ledger.ledger_type);

      setOpeningBalance(ledger.opening_balance);

    } else {

      setName("");

      setLedgerType("Customer");

      setOpeningBalance("");

    }

  }, [ledger]);

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-[#111827] rounded-xl p-8 w-[500px]">

        <h2 className="text-2xl font-bold text-white mb-6">

          {ledger ? "Edit Ledger" : "Create Ledger"}

        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ledger Name"
          className="w-full mb-4 rounded-lg bg-[#1F2937] p-3 text-white"
        />

        <select
          value={ledgerType}
          onChange={(e) => setLedgerType(e.target.value)}
          className="w-full mb-4 rounded-lg bg-[#1F2937] p-3 text-white"
        >

          <option>Customer</option>

          <option>Supplier</option>

          <option>Expense</option>

          <option>Income</option>

          <option>Bank</option>

          <option>Cash</option>

        </select>

        <input
          type="number"
          value={openingBalance}
          onChange={(e) => setOpeningBalance(e.target.value)}
          placeholder="Opening Balance"
          className="w-full mb-6 rounded-lg bg-[#1F2937] p-3 text-white"
        />

        <div className="flex justify-end gap-4">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-600 text-white"
          >
            Cancel
          </button>

          <button
            onClick={() =>
              onSave({

                name,

                ledger_type: ledgerType,

                opening_balance: Number(openingBalance),

              })
            }
            className="px-5 py-2 rounded-lg bg-blue-600 text-white"
          >
            Save
          </button>

        </div>

      </div>

    </div>

  );
}