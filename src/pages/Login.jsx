import LoginForm from "../components/forms/LoginForm";

export default function Login() {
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

      <div
        className="
        absolute
        -top-44
        -left-44
        w-[450px]
        h-[450px]
        rounded-full
        bg-blue-600/20
        blur-[150px]
        "
      />

      <div
        className="
        absolute
        -bottom-44
        -right-44
        w-[450px]
        h-[450px]
        rounded-full
        bg-indigo-600/20
        blur-[150px]
        "
      />

      <div className="relative z-10">
        <LoginForm />
      </div>

    </div>
  );
}