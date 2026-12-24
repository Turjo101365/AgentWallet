import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { auditIcon } from '../../lib/events.js';
import { formatTimeAgo, truncateAddress, humanizeAction } from '../../utils/formatters.js';
import { Icon } from './marks.jsx';

export function ActivityRail({ log, verify }) {
  return (
    <Card className="flex flex-col">
      <CardHeader
        eyebrow="Audit trail"
        title="Activity record integrity"
        badge={verify ? verify.valid ? <Badge variant="success">Verified</Badge> : <Badge variant="error">Broken at #{verify.brokenAt}</Badge> : null}
      />
      <CardContent className="pt-4">
        {!log && <div className="text-[13px] text-slate-500">Loading…</div>}
        <ol className="relative space-y-0.5 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
          {log?.slice(0, 9).map((e) => (
            <li key={e.id} className="relative flex gap-3 py-2">
              <span className="relative z-10 w-[31px] h-[31px] shrink-0 rounded-full bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-700">
                <Icon name={auditIcon(e.action)} className="text-[16px]" />
              </span>
              <div className="min-w-0 pt-0.5">
                <div className="text-[13px] font-semibold leading-snug">{humanizeAction(e.action)}</div>
                <div className="text-[11px] text-slate-500 font-mono truncate">
                  {formatTimeAgo(Math.floor(new Date(e.occurredAt).getTime() / 1000))} · {e.actor.startsWith('0x') ? truncateAddress(e.actor) : e.actor} · #{e.hash.slice(0, 8)}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <Link to="/audit" className="mt-3 text-[12.5px] font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
          {verify ? `${verify.entries} hash-chained entries` : 'Audit log'} <Icon name="arrow_forward" className="text-[16px]" />
        </Link>
      </CardContent>
    </Card>
  );
}
