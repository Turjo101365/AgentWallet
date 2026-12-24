import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { LinkButton } from '../ui/Button.jsx';
import { describeEvent, EVENT_ICON } from '../../lib/events.js';
import { useNetworkMode } from '../layout/NetworkMode.jsx';
import { formatTimeAgo } from '../../utils/formatters.js';
import { Icon } from './marks.jsx';

export function RecentTransactions({ txs, config }) {
  const { isPublic } = useNetworkMode();
  return (
    <Card>
      <CardHeader
        eyebrow="Verified payment history"
        title="Recent activity"
        subtitle="Payments and wallet updates, backed by real receipts."
        action={<LinkButton to="/transactions" size="sm">View history</LinkButton>}
      />
      <CardContent className="pt-3">
        {!txs && <div className="text-[13px] text-slate-500">Loading…</div>}
        {txs?.length === 0 && <div className="text-[13px] text-slate-500">No payments sent yet. Your first confirmed payment will appear here.</div>}
        <ul className="divide-y divide-slate-100">
          {txs?.slice(0, 6).map((t) => {
            const ev = t.events.find(e => e.name === 'TransferExecuted') || t.events[0];
            return (
              <li key={t.txHash} className="flex items-center gap-3.5 py-3">
                <span className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${t.status === 'FAILED' ? 'bg-blush text-blush-deep' : ev?.name === 'TransferExecuted' ? 'bg-sky text-sky-deep' : 'bg-slate-100 text-slate-700'}`}>
                  <Icon name={t.status === 'FAILED' ? 'error' : EVENT_ICON[ev?.name] || 'receipt_long'} className="text-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold break-words">{ev ? describeEvent(ev, config.tokens) : t.status === 'FAILED' ? 'Payment failed' : 'Payment in progress'}</div>
                  <div className="text-[11.5px] text-slate-500 font-mono truncate">
                    {t.status === 'CONFIRMED' ? 'Confirmed' : t.status === 'FAILED' ? 'Failed' : 'Pending'} · {t.blockTimestamp ? formatTimeAgo(t.blockTimestamp) : 'Time unavailable'}
                    {t.events.length > 1 ? ` · +${t.events.length - 1} event${t.events.length > 2 ? 's' : ''}` : ''}
                  </div>
                </div>
                {t.explorerUrl ? (
                  <a href={t.explorerUrl} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-1 rounded-full bg-sky px-2.5 py-1 text-[11px] font-mono font-semibold text-sky-deep hover:bg-[#c5daee]" title={t.txHash}>
                    View receipt <Icon name="open_in_new" className="text-[13px]" />
                  </a>
                ) : (
                  <span className="shrink-0 rounded-full bg-butter sim-hatch px-2.5 py-1 text-[11px] font-mono font-semibold text-butter-deep" title={`${t.txHash} (local chain, no public explorer)`}>
                    {t.txHash.slice(0, 8)}… {isPublic ? '' : 'local'}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
