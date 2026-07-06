export default function ModuleCard({
  title,
  description,
  shortcut,
  color,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className="
      cursor-pointer
      rounded-2xl
      border
      border-white/10
      bg-[#111827]
      p-6
      hover:border-blue-500
      hover:scale-105
      transition
      duration-300
      "
    >
      {/* Icon */}

      <div
        className={`
        h-16
        w-16
        rounded-2xl
        flex
        items-center
        justify-center
        text-3xl
        mb-6
        ${color}
        `}
      >
        📁
      </div>

      {/* Title */}

      <h2 className="text-2xl font-bold text-white">
        {title}
      </h2>

      {/* Description */}

      <p className="mt-3 text-gray-400">
        {description}
      </p>

      {/* Shortcut */}

      <div className="mt-6">

        <span
          className="
          rounded-lg
          bg-[#1F2937]
          px-4
          py-2
          text-sm
          text-blue-400
          "
        >
          {shortcut}
        </span>

      </div>

    </div>
  );
}