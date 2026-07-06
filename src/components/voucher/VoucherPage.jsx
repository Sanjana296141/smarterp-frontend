import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../dashboard/DashboardLayout";

import VoucherStats from "./VoucherStats";
import VoucherTable from "./VoucherTable";
import VoucherForm from "./VoucherForm";
import VoucherDetailsModal from "./VoucherDetailsModal";
import DeleteVoucherModal from "./DeleteVoucherModal";

export default function VoucherPage({

    config,

    api,

    dropdownOptions = {},

}) {{

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [selectedItem, setSelectedItem] = useState(null);

    const [showDelete, setShowDelete] = useState(false);

    const [deleteItem, setDeleteItem] = useState(null);

    const [showDetails, setShowDetails] = useState(false);

    const [detailsItem, setDetailsItem] = useState(null);

    const searchRef = useRef(null);

    const loadData = async () => {

        try {

            setLoading(true);

            const result = await api.getAll();

            setData(result);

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

    }, [])}

        // -----------------------------
    // Save Voucher
    // -----------------------------

    const handleSave = async (formData) => {

        try {

            if (selectedItem) {

                await api.update(

                    selectedItem.id,

                    formData

                );

            }

            else {

                await api.create(formData);

            }

            setShowForm(false);

            setSelectedItem(null);

            loadData();

        }

        catch (error) {

            console.log(error);

        }

    };


    // -----------------------------
    // Delete Voucher
    // -----------------------------

    const handleDelete = async (id) => {

        try {

            await api.remove(id);

            setShowDelete(false);

            setDeleteItem(null);

            loadData();

        }

        catch (error) {

            console.log(error);

        }

    };


    // -----------------------------
    // Search
    // -----------------------------

    const filteredData = data.filter((item) => {

        return JSON.stringify(item)

            .toLowerCase()

            .includes(search.toLowerCase());

    });


    // -----------------------------
    // Keyboard Shortcuts
    // -----------------------------

    useEffect(() => {

        const handleKeyDown = (e) => {

            // ALT + N → Create New Voucher

            if (

                e.altKey &&

                e.key.toLowerCase() === "n"

            ) {

                e.preventDefault();

                setSelectedItem(null);

                setShowForm(true);

            }


            // CTRL + F → Search

            if (

                e.ctrlKey &&

                e.key.toLowerCase() === "f"

            ) {

                e.preventDefault();

                searchRef.current?.focus();

            }


            // ESC → Close Everything

            if (e.key === "Escape") {

                setShowForm(false);

                setShowDelete(false);

                setShowDetails(false);

            }


            // DELETE → Delete Selected Voucher

            if (

                e.key === "Delete" &&

                detailsItem

            ) {

                setDeleteItem(detailsItem);

                setShowDelete(true);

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

    }, [detailsItem]);

        if (loading) {

        return (

            <DashboardLayout>

                <div className="text-white text-xl">

                    Loading {config.title}...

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

                        {config.title}

                    </h1>

                    <p className="mt-2 text-gray-400">

                        Manage {config.title.toLowerCase()}.

                    </p>

                </div>

                <button

                    onClick={() => {

                        setSelectedItem(null);

                        setShowForm(true);

                    }}

                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"

                >

                    {config.createButton}

                </button>

            </div>

            {/* Stats */}

            <VoucherStats

                title={config.statsTitle}

                data={filteredData}

            />

            {/* Search */}

            <div className="mt-8">

                <input

                    ref={searchRef}

                    type="text"

                    placeholder={config.searchPlaceholder}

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

            {/* Table */}

            <VoucherTable

                data={filteredData}

                columns={config.columns}

                onRowClick={(item) => {

                    setDetailsItem(item);

                    setShowDetails(true);

                }}

                onEdit={(item) => {

                    setSelectedItem(item);

                    setShowForm(true);

                }}

                onDelete={(item) => {

                    setDeleteItem(item);

                    setShowDelete(true);

                }}

            />

            {/* Form */}

            <VoucherForm

                open={showForm}

                title={

                    selectedItem

                        ? `Edit ${config.title}`

                        : `Create ${config.title}`

                }

                fields={config.fields}

                data={selectedItem}

                options={dropdownOptions}

                onSave={handleSave}

                onClose={() => {

                    setShowForm(false);

                    setSelectedItem(null);

                }}

            />

            {/* Details */}

            <VoucherDetailsModal

                open={showDetails}

                title={config.title}

                item={detailsItem}

                columns={config.columns}

                onClose={() => {

                    setShowDetails(false);

                    setDetailsItem(null);

                }}

            />

            {/* Delete */}

            <DeleteVoucherModal

                open={showDelete}

                title={config.title}

                item={deleteItem}

                onClose={() => {

                    setShowDelete(false);

                    setDeleteItem(null);

                }}

                onDelete={handleDelete}

            />

        </DashboardLayout>

    );

}