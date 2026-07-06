import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

import ReceiptStats from "../../components/receiptVoucher/ReceiptStats";
import ReceiptTable from "../../components/receiptVoucher/ReceiptTable";
import ReceiptForm from "../../components/receiptVoucher/ReceiptForm";
import DeleteReceiptModal from "../../components/receiptVoucher/DeleteReceiptModal";
import ReceiptDetailsModal from "../../components/receiptVoucher/ReceiptDetailsModal";

import {
    getReceiptVouchers,
    createReceiptVoucher,
    updateReceiptVoucher,
    deleteReceiptVoucher,
} from "../../services/receiptVoucher";

import { getLedgers } from "../../services/ledger";

export default function ReceiptVoucherPage() {

    const [receipts, setReceipts] = useState([]);

    const [ledgers, setLedgers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showForm, setShowForm] = useState(false);

    const [selectedReceipt, setSelectedReceipt] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [receiptToDelete, setReceiptToDelete] = useState(null);

    const [search, setSearch] = useState("");

    const [showDetails, setShowDetails] = useState(false);

    const [selectedReceiptDetails, setSelectedReceiptDetails] = useState(null);

    const searchRef = useRef(null);

    const [selectedRow, setSelectedRow] = useState(null);

    const loadData = async () => {

        try {

            setLoading(true);

            const receiptData = await getReceiptVouchers();

            const ledgerData = await getLedgers();

            setReceipts(receiptData);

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

    const handleSave = async (receipt) => {

        try {

            const payload = {

                ...receipt,

                company_id: 3,

            };

            if (selectedReceipt) {

                await updateReceiptVoucher(

                    selectedReceipt.id,

                    payload

                );

            }

            else {

                await createReceiptVoucher(payload);

            }

            setSelectedReceipt(null);

            setShowForm(false);

            loadData();

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

    const handleKeyDown = (e) => {

        // Alt + R

        if (e.altKey && e.key.toLowerCase() === "r") {

            e.preventDefault();

            setSelectedReceipt(null);

            setShowForm(true);

        }

        // Ctrl + F

        if (e.ctrlKey && e.key.toLowerCase() === "f") {

            e.preventDefault();

            searchRef.current?.focus();

        }

        // ESC

        if (e.key === "Escape") {

            setShowForm(false);

            setShowDeleteModal(false);

            setShowDetails(false);

        }

        // Delete Key

        if (

            e.key === "Delete" &&

            selectedRow

        ) {

            setReceiptToDelete(selectedRow);

            setShowDeleteModal(true);

        }

    };

    window.addEventListener(

        "keydown",

        handleKeyDown

    );

    return () => {

        window.removeEventListener(

            "keydown",

            handleKeyDown

        );

    };

}, [selectedRow]);

    const handleDelete = async (id) => {

        try {

            await deleteReceiptVoucher(id);

            setShowDeleteModal(false);

            setReceiptToDelete(null);

            loadData();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredReceipts = receipts.filter((receipt) =>

        receipt.narration
            ?.toLowerCase()
            .includes(search.toLowerCase())

    );

    if (loading) {

        return (

            <DashboardLayout>

                <div className="text-white text-xl">

                    Loading Receipt Vouchers...

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-white">

                        Receipt Voucher

                    </h1>

                    <p className="mt-2 text-gray-400">

                        Record all customer receipts.

                    </p>

                </div>

                <button

                    onClick={() => setShowForm(true)}

                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"

                >

                    + Create Receipt

                </button>

            </div>

            <ReceiptStats receipts={filteredReceipts} />

            <div className="mt-8">

                <input

                    ref={searchRef}

                    type="text"

                    placeholder="Search Receipt..."

                    value={search}

                    onChange={(e) =>

                        setSearch(e.target.value)

                    }

                    className="w-full rounded-xl bg-[#1F2937] border border-gray-700 p-4 text-white outline-none"

                />

            </div>

            <ReceiptTable

    receipts={filteredReceipts}

    setSelectedRow={setSelectedRow}

    onRowClick={(receipt) => {

        setSelectedReceiptDetails(receipt);

        setShowDetails(true);

    }}

    onEdit={(receipt) => {

        setSelectedReceipt(receipt);

        setShowForm(true);

    }}

    onDelete={(receipt) => {

        setReceiptToDelete(receipt);

        setShowDeleteModal(true);

    }}

/>

            <ReceiptForm

                open={showForm}

                receipt={selectedReceipt}

                ledgers={ledgers}

                onClose={() => {

                    setShowForm(false);

                    setSelectedReceipt(null);

                }}

                onSave={handleSave}

            />

            <DeleteReceiptModal

                open={showDeleteModal}

                receipt={receiptToDelete}

                onClose={() => {

                    setShowDeleteModal(false);

                    setReceiptToDelete(null);

                }}

                onDelete={handleDelete}

            />

            <ReceiptDetailsModal

    open={showDetails}

    receipt={selectedReceiptDetails}

    onClose={() => {

        setShowDetails(false);

        setSelectedReceiptDetails(null);

    }}

/>

        </DashboardLayout>

    );

}