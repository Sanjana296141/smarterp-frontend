export default function StatsCard({

    title,

    value,

    color,

    icon,

}) {

    return (

        <div
            className="
            rounded-2xl
            bg-[#111827]
            border
            border-white/10
            p-6
            hover:border-blue-500
            transition
            "
        >

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-gray-400">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white">
                        {value}
                    </h2>

                </div>

                <div
                    className={`
                    h-16
                    w-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-3xl
                    ${color}
                    `}
                >
                    {icon}
                </div>

            </div>

        </div>

    );

}