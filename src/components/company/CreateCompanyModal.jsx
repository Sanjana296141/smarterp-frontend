import { useState } from "react";

export default function CreateCompanyModal({
  open,
  onClose,
  onSave,
}) {
  const [company, setCompany] = useState({
    companyName: "",
    address: "",
    gst: "",
    year: "",
    phone: "",
    state: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    onSave(company);

    setCompany({
      companyName: "",
      address: "",
      gst: "",
      year: "",
      phone: "",
      state: "",
    });
  };

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/60
      backdrop-blur-sm
      "
    >
      <div
        className="
        w-full
        max-w-xl
        rounded-3xl
        bg-[#161C2D]
        p-8
        "
      >
        <h2 className="text-3xl font-bold text-white">
          Create Company
        </h2>

        <p className="mt-2 text-gray-400">
          Enter company information
        </p>

        <div className="mt-8 space-y-5">

          <input
            name="companyName"
            placeholder="Company Name"
            onChange={handleChange}
            value={company.companyName}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            value={company.address}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

          <input
            name="gst"
            placeholder="GST Number"
            onChange={handleChange}
            value={company.gst}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

          <input
            name="year"
            placeholder="Financial Year"
            onChange={handleChange}
            value={company.year}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

          <input
            name="phone"
            placeholder="Contact Number"
            onChange={handleChange}
            value={company.phone}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

          <input
            name="state"
            placeholder="State"
            onChange={handleChange}
            value={company.state}
            className="w-full rounded-xl bg-[#0F172A] p-4 text-white outline-none"
          />

        </div>

        <div className="mt-8 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="
            rounded-xl
            border
            border-white/20
            px-6
            py-3
            text-white
            "
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            px-6
            py-3
            font-semibold
            text-white
            "
          >
            Save Company
          </button>

        </div>

      </div>
    </div>
  );
}