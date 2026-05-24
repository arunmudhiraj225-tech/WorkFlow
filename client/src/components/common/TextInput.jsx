export default function TextInput({ label, error, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <input
        className="h-11 w-full rounded-md border border-line bg-[#101419] px-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-signal"
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
