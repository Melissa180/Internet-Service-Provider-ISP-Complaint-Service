interface ChipToggleProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export default function ChipToggle({ label, selected, onSelect }: ChipToggleProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`px-4 py-2 rounded border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
        selected
          ? "bg-orange-500 border-orange-500 text-white"
          : "bg-neutral-950 border-neutral-700 text-gray-300 hover:border-orange-400"
      }`}
    >
      {label}
    </button>
  );
}
