import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import CreditNoteForm from "../../components/creditNote/CreditNoteForm";
import CreditNoteTable from "../../components/creditNote/CreditNoteTable";
import CreditNoteStats from "../../components/creditNote/CreditNoteStats";
import DeleteCreditNoteModal from "../../components/creditNote/DeleteCreditNoteModal";
import CreditNoteDetailsModal from "../../components/creditNote/CreditNoteDetailsModal";

import {
  getCreditNotes,
  createCreditNote,
  updateCreditNote,
  deleteCreditNote,
} from "../../services/creditNote";

import { getLedgers } from "../../services/ledger";

export default function CreditNotePage() {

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

    const noteData = await getCreditNotes();

    const ledgerData = await getLedgers();

    setNotes(noteData);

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
useEffect(() => {

  const handleKey = (e) => {

    if (e.altKey && e.key.toLowerCase() === "c") {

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

    await updateCreditNote(

      selectedNote.id,

      payload

    );

  }

  else {

    await createCreditNote(payload);

  }

  setShowForm(false);

  setSelectedNote(null);

  loadData();

};

const handleDelete = async (id) => {

  await deleteCreditNote(id);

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

        Loading Credit Notes...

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

          Credit Notes

        </h1>

        <p className="mt-2 text-gray-400">

          Manage all Credit Notes.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedNote(null);

          setShowForm(true);

        }}

        className="
        bg-blue-600
        hover:bg-blue-700
        px-6
        py-3
        rounded-xl
        text-white
        "

      >

        + Create Credit Note

      </button>

    </div>

    {/* Stats */}

    <CreditNoteStats

      notes={filteredNotes}

    />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Credit Notes..."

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

    <CreditNoteTable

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

    <CreditNoteForm

      open={showForm}

      note={selectedNote}

      ledgers={ledgers}

      onClose={()=>{

        setShowForm(false);

        setSelectedNote(null);

      }}

      onSave={handleSave}

    />

    {/* Delete Modal */}

    <DeleteCreditNoteModal

      open={showDeleteModal}

      note={noteToDelete}

      onClose={()=>{

        setShowDeleteModal(false);

        setNoteToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details */}

    <CreditNoteDetailsModal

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