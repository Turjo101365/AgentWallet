import { Link } from 'react-router-dom';
import { Card } from '../ui/Card.jsx';
import { Icon } from './marks.jsx';

export function StatTile({ tone, icon, label, value, hint, to, action }) {
  const inner = (
    <Card tone={tone} className="h-full p-5 flex flex-col justify-between gap-5 group hover:-translate-y-0.5 transition-transform">
      <div className="flex items-center justify-between">
        <span className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center"><Icon name={icon} className="text-[19px]" /></span>
        <Icon name="arrow_outward" className="text-[18px] opacity-0 group-hover:opacity-60 transition-opacity" />
      </div>
      <div>
        <div className="numeral text-[40px] text-ink">{value}</div>
        <div className="text-[13px] font-bold mt-1.5">{label}</div>
        {hint && <div className="text-sm text-slate-700 mt-1 leading-snug">{hint}</div>}
        {action && <div className="mt-4 text-sm font-semibold underline underline-offset-4">{action} →</div>}
      </div>
    </Card>
  );
  return to ? <Link to={to} className="block rounded-4xl">{inner}</Link> : inner;
}
