import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import UnitForm from "../../components/unit/UnitForm";
import UnitTable from "../../components/unit/UnitTable";
import UnitStats from "../../components/unit/UnitStats";
import DeleteUnitModal from "../../components/unit/DeleteUnitModal";
import UnitDetailsModal from "../../components/unit/UnitDetailsModal";

import {
  getUnits,
  createUnit,
  updateUnit,
  deleteUnit,
} from "../../services/unit";

export default function UnitPage() {

  const [units, setUnits] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [selectedUnit, setSelectedUnit] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [unitToDelete, setUnitToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);

  const [search, setSearch] = useState("");

  const searchRef = useRef(null);

  const [selectedRow, setSelectedRow] = useState(null);
  const loadData = async () => {

  try {

    setLoading(true);

    const data = await getUnits();

    setUnits(data);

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

    if (e.altKey && e.key.toLowerCase() === "u") {

      e.preventDefault();

      setSelectedUnit(null);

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

      setUnitToDelete(selectedRow);

      setShowDeleteModal(true);

    }

  };

  window.addEventListener("keydown", handleKey);

  return () => {

    window.removeEventListener("keydown", handleKey);

  };

}, [selectedRow]);
const handleSave = async (unit) => {

  if (selectedUnit) {

    await updateUnit(

      selectedUnit.id,

      unit

    );

  }

  else {

    await createUnit(unit);

  }

  setShowForm(false);

  setSelectedUnit(null);

  loadData();

};

const handleDelete = async (id) => {

  await deleteUnit(id);

  setShowDeleteModal(false);

  setUnitToDelete(null);

  loadData();

};
const filteredUnits = units.filter((unit) =>

  unit.name
    .toLowerCase()
    .includes(search.toLowerCase())

);

if (loading) {

  return (

    <DashboardLayout>

      <div className="text-white text-xl">

        Loading Units...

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

          Units

        </h1>

        <p className="mt-2 text-gray-400">

          Manage Inventory Units.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedUnit(null);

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

        + Create Unit

      </button>

    </div>

    {/* Stats */}

    <UnitStats

      units={filteredUnits}

    />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Units..."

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

    <UnitTable

      units={filteredUnits}

      onRowClick={(unit)=>{

        setSelectedRow(unit);

        setSelectedUnit(unit);

        setShowDetails(true);

      }}

      onEdit={(unit)=>{

        setSelectedUnit(unit);

        setShowForm(true);

      }}

      onDelete={(unit)=>{

        setUnitToDelete(unit);

        setShowDeleteModal(true);

      }}

    />

    {/* Form */}

    <UnitForm

      open={showForm}

      unit={selectedUnit}

      onClose={()=>{

        setShowForm(false);

        setSelectedUnit(null);

      }}

      onSave={handleSave}

    />

    {/* Delete */}

    <DeleteUnitModal

      open={showDeleteModal}

      unit={unitToDelete}

      onClose={()=>{

        setShowDeleteModal(false);

        setUnitToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details */}

    <UnitDetailsModal

      open={showDetails}

      unit={selectedUnit}

      onClose={()=>{

        setShowDetails(false);

        setSelectedUnit(null);

      }}

    />

  </DashboardLayout>

);

}