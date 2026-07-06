export default function MasterCard({
  icon,
  title,
  description,
  shortcut,
  color,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="
      rounded-2xl
      bg-[#111827]
      border
      border-white/10
      p-6
      text-left
      transition
      hover:border-blue-500
      hover:-translate-y-1
      "
    >

      <div
        className={`
        ${color}
        h-14
        w-14
        rounded-xl
        flex
        items-center
        justify-center
        text-3xl
        `}
      >
        {icon}
      </div>

      <h2 className="mt-5 text-xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-2 text-gray-400">
        {description}
      </p>

      <div className="mt-5 text-sm text-blue-400">
        {shortcut}
      </div>

    </button>
  );
}