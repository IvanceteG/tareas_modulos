// Componente input para cada evaluación del módulo

interface NotaAvaluacioProps {
  label: string;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}

export default function NotaAvaluacio({ label, value, onChange }: NotaAvaluacioProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "") {
      onChange(undefined);
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0 && num <= 10) {
      onChange(num);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        {label}
      </label>
      <input
        type="number"
        min={0}
        max={10}
        step={0.1}
        value={value ?? ""}
        onChange={handleChange}
        placeholder="—"
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300"
      />
    </div>
  );
}