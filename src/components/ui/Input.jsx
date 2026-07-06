import clsx from "clsx";

export default function Input({
  label,
  error,
  rightIcon,
  ...props
}) {
  return (
    <div className="mb-6">

      <label className="block mb-2 text-gray-300 text-sm font-medium">
        {label}
      </label>

      <div className="relative">

        <input
          {...props}
          className={clsx(
            `
            w-full
            rounded-xl
            border
            border-[#313A55]
            bg-[#0F172A]
            px-5
            py-4
            text-white
            outline-none
            transition

            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-500/20
            `,
            error &&
              "border-red-500 focus:ring-red-500/20"
          )}
        />

        {rightIcon && (
          <div
            className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            "
          >
            {rightIcon}
          </div>
        )}

      </div>

      {error && (
        <p className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}

    </div>
  );
}