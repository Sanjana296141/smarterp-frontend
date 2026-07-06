export default function TransactionCard({

  title,

  description,

  shortcut,

  color,

  icon,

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
      p-8
      hover:border-blue-500
      hover:scale-[1.02]
      transition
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

      <h2 className="mt-8 text-4xl font-bold text-white">

        {title}

      </h2>

      <p className="mt-4 text-lg text-gray-400">

        {description}

      </p>

      <div className="mt-8">

        <span
          className="
          rounded-lg
          bg-[#1F2937]
          px-4
          py-2
          text-blue-400
          "
        >

          {shortcut}

        </span>

      </div>

    </div>

  );

}