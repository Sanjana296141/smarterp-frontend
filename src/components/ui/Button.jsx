export default function Button({
  children,
  type = "button",
  loading = false,
}) {
  return (
    <button
      type={type}
      disabled={loading}
      className="
      w-full
      rounded-xl
      bg-gradient-to-r
      from-blue-600
      to-indigo-600
      py-4
      text-white
      font-semibold
      text-lg
      transition
      hover:scale-[1.02]
      hover:shadow-xl
      active:scale-100
      disabled:opacity-60
      "
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}