export default function Filtre({ label, valeur, options, onChange }) {
  return (
    <label>
      {label}{' '}
      <select value={valeur} onChange={(e) => onChange(e.target.value)}>
        <option value="">Tous</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}