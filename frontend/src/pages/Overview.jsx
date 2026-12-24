import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/Card.jsx';
import { Alert } from '../components/ui/Alert.jsx';
import { Button, LinkButton } from '../components/ui/Button.jsx';
import { ProposalCard } from '../components/proposals/ProposalCard.jsx';
import { StatusBadge } from '../components/proposals/StatusBadge.jsx';
import { useApp } from '../app/providers.jsx';
import {
  useWalletState, useProposals, useRecipients, useAgentStatus, useTransactions, useAuditLog, useAuditVerify, useTasks, usePolicy, labelFor,
} from '../hooks/useData.js';
import { usePolling } from '../hooks/usePolling.js';
import { get, describeError } from '../lib/api.js';
import { formatAmount } from '../utils/formatters.js';
import { StatTile } from '../components/overview/StatTile.jsx';
import { TreasuryCard } from '../components/overview/TreasuryCard.jsx';
import { CommandCenter } from '../components/overview/CommandCenter.jsx';
import { RiskEngine } from '../components/overview/RiskEngine.jsx';
import { AutonomousOps } from '../components/overview/AutonomousOps.jsx';
import { RecentTransactions } from '../components/overview/RecentTransactions.jsx';
import { KillSwitch } from '../components/overview/KillSwitch.jsx';
import { ActivityRail } from '../components/overview/ActivityRail.jsx';

// ---------------------------------------------------------------------------------------- treasury

// ---------------------------------------------------------------------------------------- AI command center

// ---------------------------------------------------------------------------------------- risk engine

// ---------------------------------------------------------------------------------------- autonomy

// ---------------------------------------------------------------------------------------- transactions

// ---------------------------------------------------------------------------------------- rail

// ---------------------------------------------------------------------------------------- page

export function Overview() {
  const { config, isDemo, isOwner } = useApp();
  const wallet = useWalletState(), status = useAgentStatus(), recipients = useRecipients();
  const active = useProposals('AWAITING_APPROVAL,APPROVED,SUBMITTED');
  const txs = useTransactions(), log = useAuditLog(), verify = useAuditVerify(), tasks = useTasks(), policy = usePolicy();
  const demoStatus = usePolling(() => get('/sandbox-status'),15000,[],{enabled:isDemo});
  const state = wallet.data;
  const pending = active.data?.filter(p => p.status==='AWAITING_APPROVAL');
  const completed = txs.data?.filter(t => t.status==='CONFIRMED' && t.events.some(e => e.name==='TransferExecuted'));
  return <div className="space-y-6 sm:space-y-8">
    <PageHeader eyebrow={isDemo ? 'Your demo wallet' : 'Your wallet'} title={<>Your money,<br/><span className="text-tertiary">under your control.</span></>} actions={<LinkButton to="/controls" variant="secondary" icon="shield_lock">Safety controls</LinkButton>}>
      Tell your AI what you need. Review payments, set spending rules, and track everything in one place.
    </PageHeader>
    {wallet.error && <LoadNotice message="We couldn't load your balance." error={wallet.error} retry={wallet.refresh} />}
    <div className="grid xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-5 items-stretch">
      <TreasuryCard state={state} config={config} />
      <CommandCenter status={status.data} />
    </div>
    <section aria-label="Important payment activity" className="grid sm:grid-cols-2 gap-5">
      <StatTile tone="butter" icon="pending_actions" label="Payments to review" value={pending?.length ?? '—'} hint={pending ? pending.length ? 'Review the details before you approve a payment.' : "You're all caught up. No payments need your approval." : 'Loading payments…'} to="/proposals" action="View payments" />
      <StatTile tone="sky" icon="check_circle" label="Payments completed" value={completed?.length ?? '—'} hint={completed ? 'Confirmed transfers from this wallet. Historical evidence is separate.' : 'Loading confirmed payments…'} to="/transactions" action="View history" />
    </section>
    {(active.error || txs.error) && <LoadNotice message="We couldn't load your recent payments." error={active.error || txs.error} retry={() => {active.refresh();txs.refresh();}} />}
    {pending?.length > 0 && <section aria-labelledby="approvals-heading" className="space-y-4"><h2 id="approvals-heading" className="text-3xl">Ready for your review</h2>{pending.slice(0,2).map(p => <ProposalCard key={p.id} proposal={p} recipientLabel={labelFor(recipients.data,p.recipient)} onChanged={() => {active.refresh();wallet.refresh();}} />)}{pending.length>2 && <LinkButton to="/proposals">View all payments</LinkButton>}</section>}
    <div className="grid lg:grid-cols-2 gap-5">
      <RiskEngine state={state} policy={policy.data} demoStatus={demoStatus.data} />
      <AutonomousOps status={status.data} tasks={tasks.data} recipients={recipients.data} />
    </div>
    <RecentTransactions txs={txs.data} config={config} />
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-5 items-start">
      <KillSwitch state={state} status={status.data} demoStatus={demoStatus.data} />
      <details className="technical-details sm:p-6"><summary>Technical details & activity integrity</summary><div className="space-y-4">
        <dl className="text-sm space-y-3"><div><dt className="text-slate-600">Transaction fee balance</dt><dd className="font-semibold">{state?.executorBalanceEth != null ? formatAmount(state.executorBalanceEth,8)+' ETH' : 'Unavailable'}</dd><dd className="text-xs text-slate-600">Pays network fees; separate from the available wallet balance.</dd></div><div><dt className="text-slate-600">Network</dt><dd>{config?.networkName} · {config?.chainId}</dd></div></dl>
        <ActivityRail log={log.data} verify={verify.data} />
        <div className="flex flex-wrap gap-3"><Link to="/portfolio" className="underline font-semibold text-sm">Portfolio</Link><Link to="/audit" className="underline font-semibold text-sm">Activity log</Link><Link to="/security" className="underline font-semibold text-sm">Wallet settings</Link></div>
      </div></details>
    </div>
  </div>;
}

function LoadNotice({ message, error, retry }) {
  return <Alert variant="warning" title={message}><div className="flex flex-wrap gap-3 items-center"><span>The service may be waking up. Try again in a moment.</span><Button size="sm" variant="secondary" onClick={retry}>Try again</Button></div><details className="mt-3 text-xs"><summary className="cursor-pointer">Technical details</summary>{describeError(error)}</details></Alert>;
}
