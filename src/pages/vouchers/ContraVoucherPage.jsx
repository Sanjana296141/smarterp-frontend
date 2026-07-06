import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import ContraDetailsModal from "../../components/contraVoucher/ContraDetailsModal";
import ContraStats from "../../components/contraVoucher/ContraStats";
import ContraTable from "../../components/contraVoucher/ContraTable";
import ContraForm from "../../components/contraVoucher/ContraForm";
import DeleteContraModal from "../../components/contraVoucher/DeleteContraModal";

import {
  getContraVouchers,
  createContraVoucher,
  updateContraVoucher,
  deleteContraVoucher,
} from "../../services/contraVoucher";

import { getLedgers } from "../../services/ledger";

export default function ContraVoucherPage() {

  const [contras, setContras] = useState([]);
  const [ledgers, setLedgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedContra, setSelectedContra] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [contraToDelete, setContraToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedContraDetails, setSelectedContraDetails] = useState(null);

  const loadData = async () => {

    try {

      setLoading(true);

      const contraData = await getContraVouchers();

      const ledgerData = await getLedgers();

      setContras(contraData);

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

  const handleSave = async (contra) => {

    try {

      const payload = {

        ...contra,

        company_id: 2,

      };

      if (selectedContra) {

        await updateContraVoucher(

          selectedContra.id,

          payload

        );

      }

      else {

        await createContraVoucher(payload);

      }

      setSelectedContra(null);

      setShowForm(false);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleDelete = async (id) => {

    try {

      await deleteContraVoucher(id);

      setShowDeleteModal(false);

      setContraToDelete(null);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const filteredContras = contras.filter((item) =>

    item.narration?.toLowerCase().includes(

      search.toLowerCase()

    )

  );

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-white text-xl">

          Loading Contra Vouchers...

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

            Contra Voucher

          </h1>

          <p className="mt-2 text-gray-400">

            Record cash & bank transfers.

          </p>

        </div>

        <button

          onClick={() => {

            setSelectedContra(null);

            setShowForm(true);

          }}

          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

        >

          + Create Contra

        </button>

      </div>

      <ContraStats contras={filteredContras} />

      {/* Search */}

      <div className="mt-8">

        <input

          type="text"

          placeholder="Search Contra..."

          value={search}

          onChange={(e) =>

            setSearch(e.target.value)

          }

          className="w-full rounded-xl bg-[#1F2937] border border-gray-700 p-4 text-white outline-none"

        />

      </div>

      <ContraTable

    contras={filteredContras}

    onRowClick={(contra) => {

        setSelectedContraDetails(contra);

        setShowDetails(true);

    }}

    onEdit={(contra) => {

        setSelectedContra(contra);

        setShowForm(true);

    }}

    onDelete={(contra) => {

        setContraToDelete(contra);

        setShowDeleteModal(true);

    }}

/>

      <ContraForm

        open={showForm}

        contra={selectedContra}

        ledgers={ledgers}

        onClose={() => {

          setShowForm(false);

          setSelectedContra(null);

        }}

        onSave={handleSave}

      />

      <DeleteContraModal

        open={showDeleteModal}

        contra={contraToDelete}

        onClose={() => {

          setShowDeleteModal(false);

          setContraToDelete(null);

        }}

        onDelete={handleDelete}

      />

      <ContraDetailsModal

  open={showDetails}

  contra={selectedContraDetails}

  onClose={() => {

    setShowDetails(false);

    setSelectedContraDetails(null);

  }}

/>

    </DashboardLayout>

  );

}