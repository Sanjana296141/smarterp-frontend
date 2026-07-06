import { useEffect, useState } from "react";

export default function EditCompanyModal({
  open,
  onClose,
  company,
  onSave,
}) {
  const [form, setForm] = useState({
    companyName: "",
    address: "",
    gst: "",
    year: "",
  });

  useEffect(() => {
    if (company) {
      setForm({
        companyName: company.name,
        address: company.address,
        gst: company.gst_number,
        year: company.financial_year,
      });
    }
  }, [company]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-full max-w-lg rounded-3xl bg-[#111827] p-8">

        <h2 className="text-3xl font-bold text-white mb-6">
          Edit Company
        </h2>

        <div className="space-y-5">

          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Company Name"
            className="w-full rounded-xl bg-[#1E293B] p-4 text-white"
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="w-full rounded-xl bg-[#1E293B] p-4 text-white"
          />

          <input
            name="gst"
            value={form.gst}
            onChange={handleChange}
            placeholder="GST Number"
            className="w-full rounded-xl bg-[#1E293B] p-4 text-white"
          />

          <input
            name="year"
            value={form.year}
            onChange={handleChange}
            placeholder="Financial Year"
            className="w-full rounded-xl bg-[#1E293B] p-4 text-white"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl border border-gray-700 px-6 py-3 text-white"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(form)}
            className="rounded-xl bg-blue-600 px-6 py-3 text-white"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}