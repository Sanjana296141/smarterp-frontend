import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import DebitNoteForm from "../../components/debitNote/DebitNoteForm";
import DebitNoteTable from "../../components/debitNote/DebitNoteTable";
import DebitNoteStats from "../../components/debitNote/DebitNoteStats";
import DeleteDebitNoteModal from "../../components/debitNote/DeleteDebitNoteModal";
import DebitNoteDetailsModal from "../../components/debitNote/DebitNoteDetailsModal";

import {
  getDebitNotes,
  createDebitNote,
  updateDebitNote,
  deleteDebitNote,
} from "../../services/debitNote";

import { getLedgers } from "../../services/ledger";

export default function DebitNotePage() {

  const [notes, setNotes] = useState([]);
  const [ledgers, setLedgers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [selectedNote, setSelectedNote] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [noteToDelete, setNoteToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);

  const [search, setSearch] = useState("");

  const searchRef = useRef(null);

  const [selectedRow, setSelectedRow] = useState(null);
  const loadData = async () => {

  try {

    setLoading(true);

    const notesData = await getDebitNotes();

    const ledgerData = await getLedgers();

    setNotes(notesData);

    setLedgers(ledgerData);

  }

  finally {

    setLoading(false);

  }

};

useEffect(() => {

  loadData();

}, []);
useEffect(() => {

  const handleKey = (e) => {

    if (e.altKey && e.key.toLowerCase() === "d") {

      e.preventDefault();

      setSelectedNote(null);

      setShowForm(true);

    }

    if (e.ctrlKey && e.key.toLowerCase() === "f") {

      e.preventDefault();

      searchRef.current?.focus();

    }

    if (e.key === "Escape") {

      setShowForm(false);

      setShowDeleteModal(false);

      setShowDetails(false);

    }

    if (e.key === "Delete" && selectedRow) {

      setNoteToDelete(selectedRow);

      setShowDeleteModal(true);

    }

  };

  window.addEventListener("keydown", handleKey);

  return () => {

    window.removeEventListener("keydown", handleKey);

  };

}, [selectedRow]);

const handleSave = async (note) => {

  const payload = {

    ...note,

    company_id: 3,

  };

  if (selectedNote) {

    await updateDebitNote(

      selectedNote.id,

      payload

    );

  }

  else {

    await createDebitNote(payload);

  }

  setShowForm(false);

  setSelectedNote(null);

  loadData();

};

const handleDelete = async (id) => {

  await deleteDebitNote(id);

  setShowDeleteModal(false);

  setNoteToDelete(null);

  loadData();

};

const filteredNotes = notes.filter((note) =>

  note.narration
    ?.toLowerCase()
    .includes(search.toLowerCase())

);

if (loading) {

  return (

    <DashboardLayout>

      <div className="text-white text-xl">

        Loading Debit Notes...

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

          Debit Notes

        </h1>

        <p className="mt-2 text-gray-400">

          Manage all Debit Notes.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedNote(null);

          setShowForm(true);

        }}

        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

      >

        + Create Debit Note

      </button>

    </div>

    {/* Stats */}

    <DebitNoteStats

      notes={filteredNotes}

    />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Debit Notes..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}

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

    {/* Table */}

    <DebitNoteTable

      notes={filteredNotes}

      onRowClick={(note)=>{

        setSelectedRow(note);

        setSelectedNote(note);

        setShowDetails(true);

      }}

      onEdit={(note)=>{

        setSelectedNote(note);

        setShowForm(true);

      }}

      onDelete={(note)=>{

        setNoteToDelete(note);

        setShowDeleteModal(true);

      }}

    />

    {/* Form */}

    <DebitNoteForm

      open={showForm}

      note={selectedNote}

      ledgers={ledgers}

      onClose={()=>{

        setShowForm(false);

        setSelectedNote(null);

      }}

      onSave={handleSave}

    />

    {/* Delete */}

    <DeleteDebitNoteModal

      open={showDeleteModal}

      note={noteToDelete}

      onClose={()=>{

        setShowDeleteModal(false);

        setNoteToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details */}

    <DebitNoteDetailsModal

      open={showDetails}

      note={selectedNote}

      onClose={()=>{

        setShowDetails(false);

        setSelectedNote(null);

      }}

    />

  </DashboardLayout>

);

}