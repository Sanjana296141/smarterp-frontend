import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import JournalDetailsModal from "../../components/journalVoucher/JournalDetailsModal";
import JournalStats from "../../components/journalVoucher/JournalStats";
import JournalTable from "../../components/journalVoucher/JournalTable";
import JournalForm from "../../components/journalVoucher/JournalForm";
import DeleteJournalModal from "../../components/journalVoucher/DeleteJournalModal";

import {
  getJournalVouchers,
  createJournalVoucher,
  updateJournalVoucher,
  deleteJournalVoucher,
} from "../../services/journalVoucher";

import { getLedgers } from "../../services/ledger";

export default function JournalVoucherPage() {

  const [journals, setJournals] = useState([]);
  const [ledgers, setLedgers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [selectedJournal, setSelectedJournal] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [journalToDelete, setJournalToDelete] = useState(null);

  const [search, setSearch] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  const [selectedJournalDetails, setSelectedJournalDetails] = useState(null);

  const loadData = async () => {

    try {

      setLoading(true);

      const journalData = await getJournalVouchers();

      const ledgerData = await getLedgers();

      setJournals(journalData);

      setLedgers(ledgerData);

    }

    catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadData();

  }, []);

  const handleSave = async (journal) => {

    try {

      const payload = {

        ...journal,

        company_id: 3,

      };

      if (selectedJournal) {

        await updateJournalVoucher(

          selectedJournal.id,

          payload

        );

      }

      else {

        await createJournalVoucher(payload);

      }

      setSelectedJournal(null);

      setShowForm(false);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleDelete = async (id) => {

    try {

      await deleteJournalVoucher(id);

      setShowDeleteModal(false);

      setJournalToDelete(null);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const filteredJournals = journals.filter((journal) =>

    journal.narration?.toLowerCase().includes(

      search.toLowerCase()

    )

  );

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-white text-xl">

          Loading Journal Vouchers...

        </div>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-white">

            Journal Voucher

          </h1>

          <p className="mt-2 text-gray-400">

            Record journal entries.

          </p>

        </div>

        <button

          onClick={() => {

            setSelectedJournal(null);

            setShowForm(true);

          }}

          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

        >

          + Create Journal

        </button>

      </div>

      <JournalStats journals={filteredJournals} />

      {/* Search */}

      <div className="mt-8">

        <input

          type="text"

          placeholder="Search Journal..."

          value={search}

          onChange={(e) =>

            setSearch(e.target.value)

          }

          className="w-full rounded-xl bg-[#1F2937] border border-gray-700 p-4 text-white outline-none"

        />

      </div>

      <JournalTable

  journals={filteredJournals}

  onRowClick={(journal) => {

    setSelectedJournalDetails(journal);

    setShowDetails(true);

  }}

  onEdit={(journal) => {

    setSelectedJournal(journal);

    setShowForm(true);

  }}

  onDelete={(journal) => {

    setJournalToDelete(journal);

    setShowDeleteModal(true);

  }}

/>

      <JournalForm

        open={showForm}

        journal={selectedJournal}

        ledgers={ledgers}

        onClose={() => {

          setShowForm(false);

          setSelectedJournal(null);

        }}

        onSave={handleSave}

      />

      <DeleteJournalModal

        open={showDeleteModal}

        journal={journalToDelete}

        onClose={() => {

          setShowDeleteModal(false);

          setJournalToDelete(null);

        }}

        onDelete={handleDelete}

      />

      <JournalDetailsModal

  open={showDetails}

  journal={selectedJournalDetails}

  onClose={() => {

    setShowDetails(false);

    setSelectedJournalDetails(null);

  }}

/>

    </DashboardLayout>

  );

}