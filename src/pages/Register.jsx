import RegisterForm from "../components/forms/RegisterForm";

export default function Register() {
  return (
    <div
      className="
      relative
      min-h-screen
      overflow-hidden
      flex
      items-center
      justify-center
      bg-[#0B1120]
      px-6
      "
    >
      {/* Blue Glow */}

      <div
        className="
        absolute
        -top-52
        -left-52
        w-[500px]
        h-[500px]
        rounded-full
        bg-blue-600/20
        blur-[170px]
        "
      />

      {/* Purple Glow */}

      <div
        className="
        absolute
        -bottom-52
        -right-52
        w-[500px]
        h-[500px]
        rounded-full
        bg-indigo-600/20
        blur-[170px]
        "
      />

      <div className="relative z-10">

        <RegisterForm />

      </div>

    </div>
  );
}