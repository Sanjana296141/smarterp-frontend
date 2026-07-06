import { useEffect, useState } from "react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

import StockItemForm from "../components/stockItem/StockItemForm";
import StockItemTable from "../components/stockItem/StockItemTable";
import DeleteStockItemModal from "../components/stockItem/DeleteStockItemModal";

import {
  getStockItems,
  createStockItem,
  updateStockItem,
  deleteStockItem,
} from "../services/stockItem";

export default function StockItemPage() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const [search, setSearch] = useState("");

  // -----------------------------
  // Load Items
  // -----------------------------
  const loadItems = async () => {

    try {

      setLoading(true);

      const data = await getStockItems();

      setItems(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadItems();

  }, []);

  // -----------------------------
  // Create / Update
  // -----------------------------
  const handleSave = async (item) => {

    try {

      if (selectedItem) {

        await updateStockItem(
          selectedItem.id,
          item
        );

      } else {

        await createStockItem(item);

      }

      setShowForm(false);
      setSelectedItem(null);

      loadItems();

    } catch (error) {

      console.log(error);

    }

  };

  // -----------------------------
  // Delete
  // -----------------------------
  const handleDelete = async (id) => {

    try {

      await deleteStockItem(id);

      setShowDeleteModal(false);

      setItemToDelete(null);

      loadItems();

    } catch (error) {

      console.log(error);

    }

  };

  // -----------------------------
  // Search
  // -----------------------------
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-white text-xl">

          Loading Stock Items...

        </div>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      {/* Heading */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-white">

            Stock Items

          </h1>

          <p className="mt-2 text-gray-400">

            Manage your inventory products.

          </p>

        </div>

        <button

          onClick={() => {

            setSelectedItem(null);

            setShowForm(true);

          }}

          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          py-3
          rounded-xl
          "

        >

          + Create Item

        </button>

      </div>

      {/* Search */}

      <div className="mt-8">

        <input

          type="text"

          placeholder="Search Item..."

          value={search}

          onChange={(e) => setSearch(e.target.value)}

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

      {/* Stats */}

      <div className="mt-8">

        <div
          className="
          w-72
          rounded-xl
          bg-[#111827]
          border
          border-white/10
          p-6
          "
        >

          <div className="text-5xl">

            📦

          </div>

          <h2 className="mt-5 text-gray-400">

            Total Items

          </h2>

          <h1 className="mt-2 text-4xl font-bold text-white">

            {filteredItems.length}

          </h1>

        </div>

      </div>

      {/* Table */}

      <StockItemTable

        items={filteredItems}

        onEdit={(item) => {

          setSelectedItem(item);

          setShowForm(true);

        }}

        onDelete={(item) => {

          setItemToDelete(item);

          setShowDeleteModal(true);

        }}

      />

      {/* Create / Edit Modal */}

      <StockItemForm

        open={showForm}

        item={selectedItem}

        onClose={() => {

          setShowForm(false);

          setSelectedItem(null);

        }}

        onSave={handleSave}

      />

      {/* Delete Modal */}

      <DeleteStockItemModal

        open={showDeleteModal}

        item={itemToDelete}

        onClose={() => {

          setShowDeleteModal(false);

          setItemToDelete(null);

        }}

        onDelete={handleDelete}

      />

    </DashboardLayout>

  );

}