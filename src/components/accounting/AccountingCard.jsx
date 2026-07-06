import { useNavigate } from "react-router-dom";

export default function AccountingCard({

  title,

  description,

  icon,

  color,

  path,

}) {

  const navigate = useNavigate();

  return (

    <div

      onClick={() => navigate(path)}

      className="
      cursor-pointer
      rounded-2xl
      bg-[#111827]
      border
      border-white/10
      p-6
      hover:border-blue-500
      hover:scale-105
      transition-all
      duration-300
      "

    >

      <div

        className={`
        ${color}
        h-16
        w-16
        rounded-xl
        flex
        items-center
        justify-center
        text-3xl
        `}

      >

        {icon}

      </div>

      <h2 className="mt-6 text-2xl font-bold text-white">

        {title}

      </h2>

      <p className="mt-2 text-gray-400">

        {description}

      </p>

    </div>

  );

}