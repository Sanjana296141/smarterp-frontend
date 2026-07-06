import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import CompanyCard from "../components/company/CompanyCard";
import CreateCompanyModal from "../components/company/CreateCompanyModal";
import EditCompanyModal from "../components/company/EditCompanyModal";

import {
  getCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
  selectCompany,
} from "../services/company";

export default function CompanySelection() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] =useState(true);

  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState(null);

  // --------------------------
  // Load Companies
  // --------------------------

  const loadCompanies = async () => {
    try {
      setLoading(true);

      const data = await getCompanies();

      setCompanies(data);
    } catch (error) {
      toast.error("Unable to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  // --------------------------
  // Create Company
  // --------------------------

  const handleSaveCompany = async (company) => {
    try {
      if (companies.length >= 5) {
        toast.error("Maximum 5 companies allowed");
        return;
      }

      await createCompany({
        name: company.companyName,
        address: company.address,
        gst_number: company.gst,
        financial_year: company.year,
      });

      toast.success("Company Created");

      setShowModal(false);

      loadCompanies();
    } catch (error) {
      toast.error("Unable to create company");
    }
  };

  // --------------------------
  // Update Company
  // --------------------------

  const handleUpdateCompany = async (company) => {
    try {
      await updateCompany(selectedCompany.id, {
        name: company.companyName,
        address: company.address,
        gst_number: company.gst,
        financial_year: company.year,
      });

      toast.success("Company Updated");

      setShowEditModal(false);

      setSelectedCompany(null);

      loadCompanies();
    } catch (error) {
      toast.error("Unable to update company");
    }
  };

  // --------------------------
  // Delete Company
  //--------------------------
  const handleDeleteCompany = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this company?"
  );

  if (!confirmDelete) return;

  try {

    await deleteCompany(id);

    toast.success("Company Deleted");

    loadCompanies();

  }

  catch (error) {

    toast.error("Unable to delete company");

  }

};

const handleOpenCompany = async (company) => {
  try {
    await selectCompany(company.id);

    toast.success(
      `${company.name} Selected`
    );

    navigate("/dashboard");
  } catch (error) {
    toast.error("Unable to open company");
  }
};



  // --------------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
        <div className="text-white text-xl">
          Loading Companies...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] px-8 py-16">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            Company Selection
          </h1>

          <p className="mt-4 text-lg text-gray-400">
            Select the company you want to manage
          </p>
        </div>

        <div className="mt-16 flex justify-end">
          <button
            onClick={() => setShowModal(true)}
            className="
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            px-7
            py-3
            font-semibold
            text-white
            hover:opacity-90
            transition
            "
          >
            + Create Company
          </button>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {companies.length === 0 ? (

            <div className="col-span-full text-center text-gray-400 text-lg">
              No companies found.
              <br />
              Click "Create Company" to get started.
            </div>

          ) : (

            companies.map((company) => (

              <CompanyCard
                key={company.id}
                company={company}

                onOpen={() => handleOpenCompany(company)}

                onEdit={() => {
                  setSelectedCompany(company);
                  setShowEditModal(true);
                }}

                onDelete={() => handleDeleteCompany(company.id)}
              />

            ))

          )}

        </div>

        <CreateCompanyModal
          open={showModal}
          onClose={() => setShowModal(false)}
          onSave={handleSaveCompany}
        />

        <EditCompanyModal
          open={showEditModal}
          company={selectedCompany}
          onClose={() => setShowEditModal(false)}
          onSave={handleUpdateCompany}
        />

      </div>
    </div>
  );
}