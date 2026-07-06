import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import LedgerForm from "../components/ledger/LedgerForm";
import LedgerTable from "../components/ledger/LedgerTable";
import LedgerStats from "../components/ledger/LedgerStats";
import DeleteLedgerModal from "../components/ledger/DeleteLedgerModal";
import useLedgerShortcuts from "../hooks/useLedgerShortcuts";

import {
  getLedgers,
  createLedger,
  updateLedger,
  deleteLedger,
} from "../services/ledger";

export default function LedgerPage() {

  const [ledgers, setLedgers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("A-Z");
  const [showForm, setShowForm] = useState(false);
  const [selectedLedger, setSelectedLedger] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [ledgerToDelete, setLedgerToDelete] = useState(null);
  const searchRef = useRef(null);


  const loadLedgers = async () => {
    try {
      const data = await getLedgers();
      setLedgers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadLedgers();
  }, []);

  const handleSave = async (ledger) => {
    try {

      if (selectedLedger) {

        await updateLedger(selectedLedger.id, ledger);

      } else {

        await createLedger({
  ...ledger,
  company_id: 3,
});

      }

      setShowForm(false);
      setSelectedLedger(null);

      loadLedgers();

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {

  try {

    await deleteLedger(id);

    setShowDeleteModal(false);

    setLedgerToDelete(null);

    loadLedgers();

  } catch (error) {

    console.log(error);

  }

};

  const filteredLedgers = [...ledgers]

.filter((ledger) => {

  const matchesSearch =
    ledger.name
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" ||
    ledger.ledger_type === filter;

  return matchesSearch && matchesFilter;

})

.sort((a, b) => {

  switch (sortBy) {

    case "A-Z":
      return a.name.localeCompare(b.name);

    case "Z-A":
      return b.name.localeCompare(a.name);

    case "Balance ↑":
      return (
        Number(a.opening_balance) -
        Number(b.opening_balance)
      );

    case "Balance ↓":
      return (
        Number(b.opening_balance) -
        Number(a.opening_balance)
      );

    default:
      return 0;

  }

});

useLedgerShortcuts({

    openCreate: () => {

        setSelectedLedger(null);

        setShowForm(true);

    },

    closeModal: () => {

        setShowForm(false);

        setShowDeleteModal(false);

    },

    focusSearch: () => {

        searchRef.current?.focus();

    },

});

  return (
    <DashboardLayout>

      {/* Heading */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Ledger Management
          </h1>

          <p className="text-gray-400 mt-2">
            Manage Customer, Supplier, Bank and Cash Ledgers
          </p>

        </div>

        <div className="mt-5 flex gap-3 flex-wrap">

    <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

        ALT + L → New Ledger

    </span>

    <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

        CTRL + F → Search

    </span>

    <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

        ESC → Close

    </span>

</div>

        <button
          onClick={() => {
            setSelectedLedger(null);
            setShowForm(true);
          }}
          className="bg-blue-600 px-5 py-3 rounded-lg text-white hover:bg-blue-700"
        >
          + Create Ledger
        </button>

      </div>

      {/* Search */}

      <div className="mt-8">

        <input
          ref={searchRef}
          type="text"
          placeholder="Search Ledger..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            rounded-xl
            bg-[#1F2937]
            p-4
            text-white
            border
            border-gray-700
            outline-none
          "
        />

      </div>

      {/* Total Count */}

      <div className="mt-6 text-gray-400">

  Showing :

  <span className="ml-2 text-white font-semibold">

    {filter}

  </span>

</div>

      <LedgerStats ledgers={filteredLedgers} />

     <div className="mt-8 flex flex-wrap gap-3">

  {[
    "All",
    "Customer",
    "Supplier",
    "Bank",
    "Cash",
    "Expense",
    "Income",
  ].map((item) => (

    <button
      key={item}
      onClick={() => setFilter(item)}
      className={`
        px-5
        py-2
        rounded-xl
        transition
        ${
          filter === item
            ? "bg-blue-600 text-white"
            : "bg-[#1F2937] text-gray-300 hover:bg-[#2B3A52]"
        }
      `}
    >
      {item}
    </button>

  ))}

</div>

      <div className="mt-6 flex items-center gap-4">

  <span className="text-gray-400">

    Sort By

  </span>

  <select

    value={sortBy}

    onChange={(e) =>
      setSortBy(e.target.value)
    }

    className="
      rounded-lg
      bg-[#1F2937]
      border
      border-gray-700
      text-white
      px-4
      py-2
      outline-none
    "

  >

    <option>A-Z</option>

    <option>Z-A</option>

    <option>Balance ↑</option>

    <option>Balance ↓</option>

  </select>

</div>



      {/* Table */}

      <LedgerTable
        ledgers={filteredLedgers}
        onEdit={(ledger) => {
          setSelectedLedger(ledger);
          setShowForm(true);
        }}
        onDelete={(ledger) => {

  setLedgerToDelete(ledger);

  setShowDeleteModal(true);

}}
      />

      {/* Modal */}

      <LedgerForm
        open={showForm}
        ledger={selectedLedger}
        onClose={() => {
          setShowForm(false);
          setSelectedLedger(null);
        }}
        onSave={handleSave}
      />

      <DeleteLedgerModal

  open={showDeleteModal}

  ledger={ledgerToDelete}

  onClose={() => {

    setShowDeleteModal(false);

    setLedgerToDelete(null);

  }}

  onDelete={handleDelete}

/>

    </DashboardLayout>
  );
}