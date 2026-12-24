import { formatUnits } from 'ethers';
import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { LinkButton } from '../ui/Button.jsx';
import { useApp } from '../../app/providers.jsx';
import { formatAmount, percentOf } from '../../utils/formatters.js';

function Meter({ pct, tone = 'ink' }) {
  const color = pct >= 90 ? 'bg-blush-deep' : pct >= 60 ? 'bg-butter-deep' : tone === 'ink' ? 'bg-ink' : 'bg-mint-deep';
  return (
    <div className="h-2 rounded-full bg-slate-100 overflow-hidden" role="presentation">
      <div className={`h-full rounded-full ${color} transition-[width] duration-700`} style={{ width: `${Math.max(pct, pct > 0 ? 3 : 0)}%` }} />
    </div>
  );
}

export function RiskEngine({ state, policy, demoStatus }) {
  const { isOwner, isDemo } = useApp();
  if (!state) return <Card className="p-7 min-h-[240px] animate-pulse" aria-busy="true"><p>Loading spending rules…</p></Card>;
  return <Card>
    <CardHeader title="Your AI's spending rules" subtitle="Your AI cannot exceed these contract-enforced limits." action={<LinkButton to="/controls" size="sm">{isOwner ? 'Manage rules' : 'View rules'}</LinkButton>} />
    <CardContent className="space-y-5 pt-5">
      {state.tokens.filter(t => t.enabled).map(t => {
        const remaining = BigInt(t.dailyLimit) > BigInt(t.spentToday) ? BigInt(t.dailyLimit) - BigInt(t.spentToday) : 0n;
        return <div key={t.address} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[["Per payment", t.formatted.perTxLimit], ["Per day", t.formatted.dailyLimit], ["Spent today", t.formatted.spentToday], ["Daily allowance left", formatUnits(remaining, t.decimals)]].map(([label,value]) => <div key={label} className="rounded-2xl bg-slate-50 p-3.5"><div className="text-sm text-slate-600">{label}</div><div className="font-semibold text-lg mt-1 tabular-nums">{formatAmount(value,6)} <span className="text-sm text-slate-600">{t.symbol}</span></div></div>)}
          </div>
          <Meter pct={percentOf(t.formatted.spentToday,t.formatted.dailyLimit)} />
        </div>;
      })}
      <p className="text-xs text-slate-600">Daily limits reset at 00:00 UTC. Available funds and other safety checks may limit a payment further.</p>
      {isDemo && <div className="rounded-2xl bg-butter-soft p-4 text-sm text-butter-deep"><strong>Demo access budget — separate from the contract</strong>{demoStatus ? <p className="mt-1">Up to {demoStatus.limits.maxTxPerSession} payments per session and {demoStatus.limits.dailyTxLimit} per day across all judges. {Math.max(0,demoStatus.limits.dailyTxLimit-demoStatus.today.txCount)} payments left in today's shared budget. The server also protects a {demoStatus.limits.minTreasuryEth} ETH treasury reserve and a transaction-fee budget.</p> : <p className="mt-1">Live payments also need an invite and must fit the shared session, daily and fee budgets. Loading current budgets…</p>}</div>}
      <details className="technical-details"><summary>How these rules are enforced</summary><p className="text-slate-600">Payment and daily caps are verified by the smart contract. Approved recipients, reserves, authorization and failure protections are checked again before execution.</p><p className="text-xs text-slate-500 mt-2">Latest chain block: {state.blockNumber}. {policy?.circuitBreaker?.maxConsecutiveFailures ? 'Failure protection stops a task after '+policy.circuitBreaker.maxConsecutiveFailures+' consecutive failures.' : ''}</p></details>
    </CardContent>
  </Card>;
}
