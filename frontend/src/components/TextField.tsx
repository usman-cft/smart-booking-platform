type TextFieldProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "password" | "number" | "datetime-local";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  minLength?: number;
  min?: number | string; // a number, or a date for date inputs
};

// One form field: a small label and an input with only a bottom line.
// The parent keeps the value; this component just shows it and reports changes.
export default function TextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  minLength,
  min,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-[0.25em] text-white/50"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        minLength={minLength}
        min={min}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-lg text-white placeholder-white/25 outline-none transition focus:border-pop [color-scheme:dark] [@media(max-height:700px)]:py-2"
      />
    </div>
  );
}
