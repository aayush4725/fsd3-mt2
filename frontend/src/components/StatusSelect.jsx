import { STATUSES } from "../constants.js";

export default function StatusSelect({ value, onChange, ...props }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} {...props}>
      {STATUSES.map((status) => (
        <option key={status}>{status}</option>
      ))}
    </select>
  );
}
