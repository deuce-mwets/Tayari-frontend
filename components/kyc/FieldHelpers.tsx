export function Field({
  label,
  children,
  required,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-[13px] font-semibold mb-1.5 block">
        {label}
        {required && <span className="text-gold-deep"> *</span>}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full px-3.5 py-3 rounded-[10px] border-[1.5px] border-[--line] bg-cloud text-[14.5px] focus:outline focus:outline-2 focus:outline-purple focus:border-transparent";

export const selectClass = inputClass;
