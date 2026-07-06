import { useNavigate } from "react-router-dom";

export default function Hero() {

  const navigate = useNavigate();

  return (

    <section
      className="
      flex
      flex-col
      items-center
      justify-center
      text-center
      px-6
      pt-28
      "
    >

      <span
        className="
        rounded-full
        bg-blue-600/20
        px-5
        py-2
        text-blue-400
        text-sm
        "
      >
        Modern Business Management Software
      </span>

      <h1
        className="
        mt-8
        text-6xl
        font-extrabold
        text-white
        leading-tight
        max-w-5xl
        "
      >
        Manage your Business

        <br />

        Smarter with

        <span className="text-blue-500">
          {" "}
          SmartERP
        </span>

      </h1>

      <p
        className="
        mt-8
        max-w-3xl
        text-xl
        text-gray-400
        leading-9
        "
      >
        Inventory Management • Accounting • GST • Banking • Reports • Payroll

        <br />

        Everything you need to run your business in one place.
      </p>

      <div className="flex gap-6 mt-12">

        <button
          onClick={() => navigate("/register")}
          className="
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          px-8
          py-4
          text-lg
          font-semibold
          text-white
          "
        >
          Get Started
        </button>

        <button
          onClick={() => navigate("/login")}
          className="
          rounded-xl
          border
          border-white/20
          px-8
          py-4
          text-lg
          font-semibold
          text-white
          hover:bg-white/10
          "
        >
          Login
        </button>

      </div>

    </section>

  );

}