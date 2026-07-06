import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import SalesStats from "../../components/salesVoucher/SalesStats";
import SalesTable from "../../components/salesVoucher/SalesTable";
import SalesForm from "../../components/salesVoucher/SalesForm";
import SalesDetailsModal from "../../components/salesVoucher/SalesDetailsModal";
import DeleteSalesModal from "../../components/salesVoucher/DeleteSalesModal";

import {
  getSalesVouchers,
  createSalesVoucher,
  updateSalesVoucher,
  deleteSalesVoucher,
} from "../../services/salesVoucher";

import { getLedgers } from "../../services/ledger";

export default function SalesVoucherPage() {

  const [sales, setSales] = useState([]);
  const [ledgers, setLedgers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [saleToDelete, setSaleToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);
  const [selectedSaleDetails, setSelectedSaleDetails] = useState(null);

  const [search, setSearch] = useState("");

  const searchRef = useRef(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const loadData = async () => {

    try {

      setLoading(true);

      const salesData = await getSalesVouchers();

      const ledgerData = await getLedgers();

      setSales(salesData);

      setLedgers(ledgerData);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadData();

  }, []);

  useEffect(() => {

    const handleKey = (e) => {

      if (e.altKey && e.key.toLowerCase() === "s") {

        e.preventDefault();

        setSelectedSale(null);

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

        setSaleToDelete(selectedRow);

        setShowDeleteModal(true);

      }

    };

    window.addEventListener("keydown", handleKey);

    return () => {

      window.removeEventListener("keydown", handleKey);

    };

  }, [selectedRow]);

  const handleSave = async (sale) => {

    const payload = {

      ...sale,

      company_id: 3,

    };

    if (selectedSale) {

      await updateSalesVoucher(selectedSale.id, payload);

    } else {

      await createSalesVoucher(payload);

    }

    setShowForm(false);

    setSelectedSale(null);

    loadData();

  };

  const handleDelete = async (id) => {

    await deleteSalesVoucher(id);

    setShowDeleteModal(false);

    loadData();

  };

  const filteredSales = sales.filter((sale) =>
    sale.narration
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-white text-xl">

          Loading Sales Vouchers...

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

          Sales Voucher

        </h1>

        <p className="mt-2 text-gray-400">

          Record all business sales.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedSale(null);

          setShowForm(true);

        }}

        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

      >

        + Create Sales

      </button>

    </div>

    {/* Stats */}

    <SalesStats sales={filteredSales} />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Sales..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

        className="w-full rounded-xl bg-[#1F2937] border border-gray-700 p-4 text-white outline-none"

      />

    </div>

    {/* Table */}

    <SalesTable

      sales={filteredSales}

      onRowClick={(sale) => {

        setSelectedRow(sale);

        setSelectedSaleDetails(sale);

        setShowDetails(true);

      }}

      onEdit={(sale) => {

        setSelectedSale(sale);

        setShowForm(true);

      }}

      onDelete={(sale) => {

        setSaleToDelete(sale);

        setShowDeleteModal(true);

      }}

    />

    {/* Form */}

    <SalesForm

      open={showForm}

      sale={selectedSale}

      ledgers={ledgers}

      onClose={() => {

        setShowForm(false);

        setSelectedSale(null);

      }}

      onSave={handleSave}

    />

    {/* Delete */}

    <DeleteSalesModal

      open={showDeleteModal}

      sale={saleToDelete}

      onClose={() => {

        setShowDeleteModal(false);

        setSaleToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details */}

    <SalesDetailsModal

      open={showDetails}

      sale={selectedSaleDetails}

      onClose={() => {

        setShowDetails(false);

        setSelectedSaleDetails(null);

      }}

    />

  </DashboardLayout>

);
}