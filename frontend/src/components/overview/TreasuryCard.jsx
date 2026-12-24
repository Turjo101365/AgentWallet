import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { useApp } from '../../app/providers.jsx';
import { explorerAddress } from '../../lib/networks.js';
import { useNetworkMode } from '../layout/NetworkMode.jsx';
import { formatAmount, truncateAddress } from '../../utils/formatters.js';
import { Icon } from './marks.jsx';

export function TreasuryCard({ state, config }) {
  const { isDemo, isOwner } = useApp();
  const { isPublic } = useNetworkMode();
  if (!state) return <Card tone="mint" aria-busy="true" className="min-h-[300px] p-7 animate-pulse"><h3 className="text-2xl">Available balance</h3><p className="mt-4 text-mint-deep">Loading your live balance…</p></Card>;
  const [main, ...rest] = state.tokens;
  const contractLink = explorerAddress(config, config.contractAddress);
  return (
    <Card tone="mint" className="relative overflow-hidden flex flex-col">
      <CardHeader
        eyebrow={isDemo ? 'Shared demo wallet' : 'Wallet balance'}
        title="Available balance"
        badge={state.paused ? <Badge variant="error">Payments paused</Badge> : <Badge variant="success">{isPublic ? 'Test ETH' : 'Local simulation'}</Badge>}
      />
      <CardContent className="pt-3 flex-1 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="numeral text-[56px] sm:text-[72px] text-ink">{formatAmount(main.formatted.balance, 6)}</span>
            <span className="font-display text-2xl text-mint-deep">{main.symbol}</span>
          </div>
          <div className="mt-2 text-[13px] text-mint-deep/90">
            {isPublic ? 'Sepolia test ETH — no real money.' : 'Local simulation funds — no real money.'} {isDemo ? 'Shared demo funds managed by the team, not your personal wallet.' : 'Read directly from your wallet contract.'}
          </div>
        </div>
        {rest.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-2">
            {rest.map((t) => (
              <div key={t.address} className="rounded-2xl bg-white/55 px-4 py-3">
                <div className="eyebrow text-mint-deep/80">{t.symbol}{t.testOnly ? ' · test token' : ''}</div>
                <div className="font-mono text-lg text-ink mt-0.5">{formatAmount(t.formatted.balance, 4)}</div>
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="font-mono text-mint-deep" title={config.contractAddress}>
            {contractLink ? (
              <a className="underline hover:text-ink" href={contractLink} target="_blank" rel="noreferrer">
                View wallet on explorer ↗
              </a>
            ) : (
              <>{truncateAddress(config.contractAddress, 8, 6)} · local, no explorer</>
            )}
          </span>
          <Link to="/funding" className="font-semibold text-ink inline-flex items-center gap-1 hover:gap-2 transition-all">
            {isDemo ? 'Wallet details' : isOwner ? 'Manage funds' : 'View balance'} <Icon name="arrow_forward" className="text-[16px]" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
