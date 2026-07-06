export default function StockGroupCard({

    groups,

}) {

    const total = groups.length;

    return (

        <div
            className="
            mt-8
            grid
            md:grid-cols-4
            gap-6
            "
        >

            <div
                className="
                rounded-xl
                bg-[#111827]
                p-6
                border
                border-white/10
                "
            >

                <div className="text-3xl">

                    📦

                </div>

                <h3
                    className="
                    mt-4
                    text-gray-400
                    "
                >

                    Total Groups

                </h3>

                <h1
                    className="
                    mt-2
                    text-4xl
                    font-bold
                    text-white
                    "
                >

                    {total}

                </h1>

            </div>

        </div>

    );

}