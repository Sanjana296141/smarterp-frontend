import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../../components/dashboard/DashboardLayout";

import PaymentStats from "../../components/paymentVoucher/PaymentStats";
import PaymentTable from "../../components/paymentVoucher/PaymentTable";
import PaymentForm from "../../components/paymentVoucher/PaymentForm";
import DeletePaymentModal from "../../components/paymentVoucher/DeletePaymentModal";
import PaymentDetailsModal from "../../components/paymentVoucher/PaymentDetailsModal";

import {
  getPaymentVouchers,
  createPaymentVoucher,
  updatePaymentVoucher,
  deletePaymentVoucher,
} from "../../services/paymentVoucher";

import { getLedgers } from "../../services/ledger";

export default function PaymentVoucherPage() {

  const [payments, setPayments] = useState([]);
  const [ledgers, setLedgers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);

  const [search, setSearch] = useState("");

  const searchRef = useRef(null);

  const [selectedRow, setSelectedRow] = useState(null);

  const loadData = async () => {

  try {

    setLoading(true);

    const paymentData = await getPaymentVouchers();

    const ledgerData = await getLedgers();

    setPayments(paymentData);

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

    if (e.altKey && e.key.toLowerCase() === "p") {

      e.preventDefault();

      setSelectedPayment(null);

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

      setPaymentToDelete(selectedRow);

      setShowDeleteModal(true);

    }

  };

  window.addEventListener("keydown", handleKey);

  return () => {

    window.removeEventListener("keydown", handleKey);

  };

}, [selectedRow]);

const handleSave = async (payment) => {

  try {

    const payload = {

      ...payment,

      company_id: 3,

    };

    if (selectedPayment) {

      await updatePaymentVoucher(

        selectedPayment.id,

        payload

      );

    }

    else {

      await createPaymentVoucher(payload);

    }

    setShowForm(false);

    setSelectedPayment(null);

    loadData();

  }

  catch (error) {

    console.log(error);

  }

};

const handleDelete = async (id) => {

  try {

    await deletePaymentVoucher(id);

    setShowDeleteModal(false);

    setPaymentToDelete(null);

    loadData();

  }

  catch (error) {

    console.log(error);

  }

};

const filteredPayments = payments.filter((payment) =>

  payment.narration
    ?.toLowerCase()
    .includes(search.toLowerCase())

);

if (loading) {

  return (

    <DashboardLayout>

      <div className="text-white text-xl">

        Loading Payment Vouchers...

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

          Payment Voucher

        </h1>

        <p className="mt-2 text-gray-400">

          Record all business payments.

        </p>

      </div>

      <button

        onClick={() => {

          setSelectedPayment(null);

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

        + Create Payment

      </button>

    </div>

    {/* Stats */}

    <PaymentStats

      payments={filteredPayments}

    />

    {/* Search */}

    <div className="mt-8">

      <input

        ref={searchRef}

        type="text"

        placeholder="Search Payment..."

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

    <PaymentTable

      payments={filteredPayments}

      onRowSelect={(payment)=>{

        setSelectedRow(payment);

        setSelectedPayment(payment);

        setShowDetails(true);

      }}

      onEdit={(payment)=>{

        setSelectedPayment(payment);

        setShowForm(true);

      }}

      onDelete={(payment)=>{

        setPaymentToDelete(payment);

        setShowDeleteModal(true);

      }}

    />

    {/* Form */}

    <PaymentForm

      open={showForm}

      payment={selectedPayment}

      ledgers={ledgers}

      onClose={()=>{

        setShowForm(false);

        setSelectedPayment(null);

      }}

      onSave={handleSave}

    />

    {/* Delete Modal */}

    <DeletePaymentModal

      open={showDeleteModal}

      payment={paymentToDelete}

      onClose={()=>{

        setShowDeleteModal(false);

        setPaymentToDelete(null);

      }}

      onDelete={handleDelete}

    />

    {/* Details Modal */}

    <PaymentDetailsModal

      open={showDetails}

      payment={selectedPayment}

      ledger={

        ledgers.find(

          l=>l.id===selectedPayment?.ledger_id

        )?.name

      }

      company="Butterfly Pvt Ltd"

      onClose={()=>{

        setShowDetails(false);

        setSelectedPayment(null);

      }}

    />

  </DashboardLayout>

);

}