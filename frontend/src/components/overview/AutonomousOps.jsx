import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { useApp } from '../../app/providers.jsx';
import { labelFor } from '../../hooks/useData.js';
import { formatTimeAgo, formatDateTime, truncateAddress } from '../../utils/formatters.js';
import { Icon } from './marks.jsx';

const TASK_TONE = { ACTIVE: 'success', PENDING_AUTHORIZATION: 'warning', PAUSED: 'warning', FAILED: 'error' };

export function AutonomousOps({ status, tasks, recipients }) {
  const { judgeSite } = useApp();
  const automationPaused = status?.automation?.paused;
  const list = (tasks || []).filter((t) => ['ACTIVE', 'PENDING_AUTHORIZATION', 'PAUSED'].includes(t.status));
  const done = (tasks || []).filter((t) => !['ACTIVE', 'PENDING_AUTHORIZATION', 'PAUSED'].includes(t.status));
  const lastTick = status?.scheduler?.lastTickAt;
  return (
    <Card tone="lilac" className="flex flex-col">
      <CardHeader
        eyebrow="Approved permissions"
        title="Automatic payments"
        badge={status ? automationPaused ? <Badge variant="error">Automation paused</Badge> : <Badge variant="neutral">{judgeSite ? 'Requires open page' : 'Available'}</Badge> : null}
      />
      <CardContent className="pt-4 space-y-4 flex-1 flex flex-col">
        <p className="text-sm text-lilac-deep">Let your AI complete approved payments within the limits you set.</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Active', list.filter((t) => t.status === 'ACTIVE').length],
            ['Needs approval', list.filter((t) => t.status === 'PENDING_AUTHORIZATION').length],
            ['Finished / expired', done.length],
          ].map(([label, n]) => (
            <div key={label} className="rounded-2xl bg-white/55 px-3 py-2.5">
              <div className="numeral text-[30px]">{tasks ? n : '—'}</div>
              <div className="text-[11.5px] font-semibold text-lilac-deep mt-1">{label}</div>
            </div>
          ))}
        </div>
        <ul className="space-y-2 flex-1">
          {[...list, ...done].slice(0, 4).map((t) => (
            <li key={t.id} className="rounded-2xl bg-white/70 px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[13.5px] truncate">{t.title}</span>
                <Badge variant={TASK_TONE[t.status] || 'neutral'}>{t.status === 'PENDING_AUTHORIZATION' ? 'needs approval' : t.status.toLowerCase()}</Badge>
              </div>
              <div className="text-[12px] text-slate-600 font-mono mt-1 truncate">
                {t.amountFormatted} {t.token.symbol} → {labelFor(recipients, t.recipient) || truncateAddress(t.recipient)} · {t.scheduleDescription}
              </div>
              <div className="text-[11.5px] text-slate-500 mt-0.5">
                Runs {t.runsCount}{t.maxRuns ? `/${t.maxRuns}` : ''} · next {t.nextRunAt ? formatDateTime(t.nextRunAt) : '—'}
              </div>
            </li>
          ))}
          {!tasks && <li className="text-sm text-lilac-deep">Loading automatic payments…</li>}
          {tasks && list.length + done.length === 0 && (
            <li className="rounded-2xl bg-white/50 px-4 py-4 text-[13px] text-lilac-deep">
              No automatic payments yet. Set a limit and authorize your first payment schedule on the Automations page.
            </li>
          )}
        </ul>
        <div className="flex items-center justify-between text-[12px] text-lilac-deep">
          <span>{judgeSite ? 'Process due payments on the Automations page.' : lastTick ? 'Last checked '+formatTimeAgo(Math.floor(lastTick / 1000)) : 'No schedules processed yet.'}</span>
          <Link to="/automation" className="font-semibold text-ink inline-flex items-center gap-1 hover:gap-2 transition-all">Manage automations <Icon name="arrow_forward" className="text-[16px]" /></Link>
        </div>
      </CardContent>
    </Card>
  );
}
