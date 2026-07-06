import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";

import {
  getStockGroups,
  createStockGroup,
  updateStockGroup,
  deleteStockGroup,
} from "../services/stockGroup";

import StockGroupTable from "../components/stockGroup/StockGroupTable";
import StockGroupForm from "../components/stockGroup/StockGroupForm";
import StockGroupCard from "../components/stockGroup/StockGroupCard";
import DeleteStockGroupModal from "../components/stockGroup/DeleteStockGroupModal";
import useStockGroupShortcuts from "../hooks/useStockGroupShortcuts";

export default function StockGroupPage() {

  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState(null);

  const loadGroups = async () => {

    try {

      const data = await getStockGroups();

      setGroups(data);

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    loadGroups();

  }, []);

  const handleSave = async (group) => {

  try {

    if (selectedGroup) {

      await updateStockGroup(

        selectedGroup.id,

        group

      );

    }

    else {

      await createStockGroup({

        ...group,

        company_id: 2,

      });

    }

    setShowForm(false);

    setSelectedGroup(null);

    loadGroups();

  }

  catch (error) {

    console.log(error);

  }

};

const handleDelete = async (id) => {

    await deleteStockGroup(id);

    setShowDeleteModal(false);

    setGroupToDelete(null);

    loadGroups();

};

const filteredGroups = groups.filter((group) =>
  group.name.toLowerCase().includes(search.toLowerCase())
);


useStockGroupShortcuts({

  openCreate: () => {

    setSelectedGroup(null);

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

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-white">

            Stock Groups

          </h1>

          <p className="text-gray-400 mt-2">

            Organize products into categories.

          </p>

        </div>

        <div className="mt-5 flex flex-wrap gap-3">

  <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

    ALT + S → New Group

  </span>

  <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

    CTRL + F → Search

  </span>

  <span className="bg-[#1F2937] px-3 py-2 rounded-lg text-gray-300">

    ESC → Close

  </span>

</div>

        <button

          onClick={() => setShowForm(true)}

          className="
          bg-blue-600
          px-6
          py-3
          rounded-xl
          text-white
          "

        >

          + Create Group

        </button>

      </div>

      <div className="mt-8">

    <input

        ref={searchRef}

        type="text"

        placeholder="Search Stock Group..."

        value={search}

        onChange={(e) =>
            setSearch(e.target.value)
        }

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

<StockGroupCard

    groups={filteredGroups}

/>

      <StockGroupTable

  groups={filteredGroups}

  onEdit={(group) => {

    setSelectedGroup(group);

    setShowForm(true);

  }}

  onDelete={(group) => {

    setGroupToDelete(group);

    setShowDeleteModal(true);

}}

/>
      <StockGroupForm

  open={showForm}

  group={selectedGroup}

  onClose={() => {

    setShowForm(false);

    setSelectedGroup(null);

  }}

  onSave={handleSave}

/>

<DeleteStockGroupModal

    open={showDeleteModal}

    group={groupToDelete}

    onClose={() => {

        setShowDeleteModal(false);

        setGroupToDelete(null);

    }}

    onDelete={handleDelete}

/>
    </DashboardLayout>

  );

}