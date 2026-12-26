type TextAreaFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

// Like TextField, but for longer text (several lines).
export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: TextAreaFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-[0.25em] text-white/50"
      >
        {label}
      </label>
      <textarea
        id={id}
        required
        rows={3}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full resize-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-lg text-white placeholder-white/25 outline-none transition focus:border-pop"
      />
    </div>
  );
}
