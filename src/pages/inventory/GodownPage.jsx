import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import GodownForm from "../../components/godown/GodownForm";
import GodownTable from "../../components/godown/GodownTable";
import GodownStats from "../../components/godown/GodownStats";
import DeleteGodownModal from "../../components/godown/DeleteGodownModal";
import GodownDetailsModal from "../../components/godown/GodownDetailsModal";

import {
  getGodowns,
  createGodown,
  updateGodown,
  deleteGodown,
} from "../../services/godown";

export default function GodownPage() {

  const [godowns, setGodowns] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [selectedGodown, setSelectedGodown] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [godownToDelete, setGodownToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);

  const [search, setSearch] = useState("");

  const searchRef = useRef(null);

  const [selectedRow, setSelectedRow] = useState(null);
  const loadData = async () => {

  try {

    setLoading(true);

    const data = await getGodowns();

    setGodowns(data);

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

    if (e.altKey && e.key.toLowerCase() === "g") {

      e.preventDefault();

      setSelectedGodown(null);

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

      setGodownToDelete(selectedRow);

      setShowDeleteModal(true);

    }

  };

  window.addEventListener("keydown", handleKey);

  return () => {

    window.removeEventListener("keydown", handleKey);

  };

}, [selectedRow]);
const handleSave = async (godown) => {

  if (selectedGodown) {

    await updateGodown(

      selectedGodown.id,

      godown

    );

  }

  else {

    await createGodown(godown);

  }

  setShowForm(false);

  setSelectedGodown(null);

  loadData();

};

const handleDelete = async (id) => {

  await deleteGodown(id);

  setShowDeleteModal(false);

  setGodownToDelete(null);

  loadData();

};
const filteredGodowns = godowns.filter((godown) =>

  godown.name
    .toLowerCase()
    .includes(search.toLowerCase())

);

if (loading) {

  return (

    <DashboardLayout>

      <div className="text-white text-xl">

        Loading Godowns...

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

          Godowns

        </h1>

        <p className="mt-2 text-gray-400">

          Manage warehouses and storage locations.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedGodown(null);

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

        + Create Godown

      </button>

    </div>

    {/* Stats */}

    <GodownStats

      godowns={filteredGodowns}

    />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Godowns..."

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

    <GodownTable

      godowns={filteredGodowns}

      onRowClick={(godown)=>{

        setSelectedRow(godown);

        setSelectedGodown(godown);

        setShowDetails(true);

      }}

      onEdit={(godown)=>{

        setSelectedGodown(godown);

        setShowForm(true);

      }}

      onDelete={(godown)=>{

        setGodownToDelete(godown);

        setShowDeleteModal(true);

      }}

    />

    {/* Form */}

    <GodownForm

      open={showForm}

      godown={selectedGodown}

      onClose={()=>{

        setShowForm(false);

        setSelectedGodown(null);

      }}

      onSave={handleSave}

    />

    {/* Delete Modal */}

    <DeleteGodownModal

      open={showDeleteModal}

      godown={godownToDelete}

      onClose={()=>{

        setShowDeleteModal(false);

        setGodownToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details Modal */}

    <GodownDetailsModal

      open={showDetails}

      godown={selectedGodown}

      onClose={()=>{

        setShowDetails(false);

        setSelectedGodown(null);

      }}

    />

  </DashboardLayout>

);

}