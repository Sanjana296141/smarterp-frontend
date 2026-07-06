import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import PurchaseStats from "../../components/purchaseVoucher/PurchaseStats";
import PurchaseTable from "../../components/purchaseVoucher/PurchaseTable";
import PurchaseForm from "../../components/purchaseVoucher/PurchaseForm";
import DeletePurchaseModal from "../../components/purchaseVoucher/DeletePurchaseModal";
import PurchaseDetailsModal from "../../components/purchaseVoucher/PurchaseDetailsModal";

import {

  getPurchaseVouchers,
  createPurchaseVoucher,
  updatePurchaseVoucher,
  deletePurchaseVoucher,

} from "../../services/purchaseVoucher";

import { getLedgers } from "../../services/ledger";

export default function PurchaseVoucherPage() {

  const [purchases, setPurchases] = useState([]);

  const [ledgers, setLedgers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [selectedPurchase, setSelectedPurchase] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [purchaseToDelete, setPurchaseToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);

  const [selectedPurchaseDetails, setSelectedPurchaseDetails] = useState(null);

  const [search, setSearch] = useState("");
  const searchRef = useRef(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const loadData = async () => {

    try {

      setLoading(true);

      const purchaseData = await getPurchaseVouchers();

      const ledgerData = await getLedgers();

      setPurchases(purchaseData);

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

        // Alt + P
        if (e.altKey && e.key.toLowerCase() === "p") {

            e.preventDefault();

            setSelectedPurchase(null);

            setShowForm(true);

        }

        // Ctrl + F
        if (e.ctrlKey && e.key.toLowerCase() === "f") {

            e.preventDefault();

            searchRef.current?.focus();

        }

        // Escape
        if (e.key === "Escape") {

            setShowForm(false);

            setShowDeleteModal(false);

            setShowDetails(false);

        }

        // Delete
        if (e.key === "Delete" && selectedRow) {

            setPurchaseToDelete(selectedRow);

            setShowDeleteModal(true);

        }

    };

    window.addEventListener("keydown", handleKey);

    return () => {

        window.removeEventListener("keydown", handleKey);

    };

}, [selectedRow]);

  const handleSave = async (purchase) => {

    const payload = {

      ...purchase,

      company_id: 3,

    };

    try {

      if (selectedPurchase) {

        await updatePurchaseVoucher(

          selectedPurchase.id,

          payload

        );

      }

      else {

        await createPurchaseVoucher(payload);

      }

      setShowForm(false);

      setSelectedPurchase(null);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleDelete = async (id) => {

    try {

      await deletePurchaseVoucher(id);

      setShowDeleteModal(false);

      setPurchaseToDelete(null);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const filteredPurchases = purchases.filter((purchase) =>

    purchase.narration

      ?.toLowerCase()

      .includes(search.toLowerCase())

  );

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-white text-xl">

          Loading Purchase Vouchers...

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

            Purchase Voucher

          </h1>

          <p className="mt-2 text-gray-400">

            Record business purchases.

          </p>

        </div>

        <button

          onClick={() => {

            setSelectedPurchase(null);

            setShowForm(true);

          }}

          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

        >

          + Create Purchase

        </button>

      </div>

      <PurchaseStats purchases={filteredPurchases} />

      <div className="mt-8">

        <input

          type="text"
          ref={searchRef}
          placeholder="Search Purchase..."

          value={search}

          onChange={(e) => setSearch(e.target.value)}

          className="w-full rounded-xl bg-[#1F2937] border border-gray-700 p-4 text-white outline-none"

        />

      </div>

      <PurchaseTable

        purchases={filteredPurchases}

        onRowClick={(purchase) => {

          setSelectedPurchaseDetails(purchase);

          setShowDetails(true);

        }}

        onEdit={(purchase) => {

          setSelectedPurchase(purchase);

          setShowForm(true);

        }}

        onDelete={(purchase) => {

          setPurchaseToDelete(purchase);

          setShowDeleteModal(true);

        }}

      />

      <PurchaseForm

        open={showForm}

        purchase={selectedPurchase}

        ledgers={ledgers}

        onClose={() => {

          setShowForm(false);

          setSelectedPurchase(null);

        }}

        onSave={handleSave}

      />

      <DeletePurchaseModal

        open={showDeleteModal}

        purchase={purchaseToDelete}

        onClose={() => {

          setShowDeleteModal(false);

          setPurchaseToDelete(null);

        }}

        onDelete={handleDelete}

      />

      <PurchaseDetailsModal

        open={showDetails}

        purchase={selectedPurchaseDetails}

        onClose={() => {

          setShowDetails(false);

          setSelectedPurchaseDetails(null);

        }}

      />

    </DashboardLayout>

  );

}