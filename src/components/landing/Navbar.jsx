import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  return (

    <nav
      className="
      flex
      items-center
      justify-between
      px-14
      py-6
      "
    >

      {/* Logo */}

      <h1
        className="
        text-3xl
        font-bold
        text-white
        "
      >
        SmartERP
      </h1>

      <div className="flex gap-4">

        <button
          onClick={() => navigate("/login")}
          className="
          px-6
          py-3
          rounded-xl
          border
          border-white/20
          text-white
          hover:bg-white/10
          transition
          "
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          className="
          px-6
          py-3
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-white
          hover:opacity-90
          transition
          "
        >
          Register
        </button>

      </div>

    </nav>

  );

}