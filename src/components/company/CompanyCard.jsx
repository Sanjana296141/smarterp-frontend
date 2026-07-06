import {
  Building2,
  MapPin,
  Calendar,
  BadgeIndianRupee,
  Pencil,
  Trash2,
} from "lucide-react";

export default function CompanyCard({
  company,
  onOpen,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-white/10
      bg-[#111827]
      p-7
      shadow-xl
      transition
      hover:-translate-y-2
      hover:border-blue-500
      hover:shadow-blue-500/20
      "
    >
      {/* Company Name */}

      <div className="flex items-center gap-3 mb-6">
        <div
          className="
          h-14
          w-14
          rounded-2xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          flex
          items-center
          justify-center
          "
        >
          <Building2 className="text-white" size={28} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            {company.name}
          </h2>

          <p className="text-gray-400 text-sm">
            SmartERP Company
          </p>
        </div>
      </div>

      {/* Company Info */}

      <div className="space-y-4">

        <div className="flex items-center gap-3">

          <BadgeIndianRupee
            size={18}
            className="text-blue-400"
          />

          <span className="text-gray-300">
            {company.gst_number}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <MapPin
            size={18}
            className="text-blue-400"
          />

          <span className="text-gray-300">
            {company.address}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Calendar
            size={18}
            className="text-blue-400"
          />

          <span className="text-gray-300">
            {company.financial_year}
          </span>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-8 flex gap-3">

        <button
          onClick={onOpen}
          className="
          flex-1
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          py-3
          font-semibold
          text-white
          hover:opacity-90
          "
        >
          Select
        </button>

        <button
          onClick={onEdit}
          className="
          rounded-xl
          border
          border-gray-700
          p-3
          text-white
          hover:border-blue-500
          "
        >
          <Pencil size={18} />
        </button>

        <button
          onClick={onDelete}
          className="
          rounded-xl
          border
          border-red-500
          p-3
          text-red-400
          hover:bg-red-500
          hover:text-white
          "
        >
          <Trash2 size={18} />
        </button>

      </div>

    </div>
  );
}