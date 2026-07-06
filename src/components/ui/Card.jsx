export default function Card({ children }) {
  return (
    <div
      className="
      w-full
      max-w-md
      rounded-3xl
      border
      border-white/10
      bg-[#141B2D]/90
      backdrop-blur-xl
      shadow-2xl
      p-10
      "
    >
      {children}
    </div>
  );
}