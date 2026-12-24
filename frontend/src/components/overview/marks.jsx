export function Icon({ name, className = '' }) {
  return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export function Dot({ ok }) {
  return <span aria-hidden="true" className={`inline-block w-2 h-2 rounded-full ${ok ? 'bg-mint-deep' : 'bg-blush-deep'}`} />;
}
