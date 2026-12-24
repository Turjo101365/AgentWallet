import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { LinkButton } from '../ui/Button.jsx';
import { useApp } from '../../app/providers.jsx';
import { Dot } from './marks.jsx';

export function KillSwitch({ state, status, demoStatus }) {
  const { isDemo, isOwner, judgeSite } = useApp();
  if (!state) return null;
  const rows = [
    ...(isDemo && demoStatus ? [['Demo payment access', demoStatus.executionEnabled, demoStatus.executionEnabled ? demoStatus.session?.executionAllowed ? 'Enabled for this session' : 'Invite required' : 'Paused by admin']] : []),
    ['Wallet payments', !state.paused, state.paused ? 'Paused' : 'Enabled'],
    ['Payment submitter', state.executorIsOnChainAgent, state.executorIsOnChainAgent ? 'Authorized' : 'Not authorized'],
    ['AI assistant', !state.agentPaused?.paused, state.agentPaused?.paused ? 'Paused' : 'Available'],
    ['Automatic payments', !status?.automation?.paused, status?.automation?.paused ? 'Paused' : judgeSite ? 'Page must stay open' : 'Available'],
  ];
  return (
    <Card tone="blush">
      <CardHeader eyebrow="Emergency" title="Emergency controls" />
      <CardContent className="pt-4 space-y-4">
        <ul className="space-y-2">
          {rows.map(([label, ok, text]) => (
            <li key={label} className="flex items-center justify-between gap-3 rounded-2xl bg-white/60 px-4 py-2.5 text-[13px]">
              <span className="font-semibold">{label}</span>
              <span className="inline-flex items-center gap-2 font-mono text-[11.5px]"><Dot ok={ok} />{text}</span>
            </li>
          ))}
        </ul>
        <p className="text-[12px] text-blush-deep leading-snug">
          Pause blocks new payments. Emergency stop also removes the AI's permission to submit payments. {isDemo ? 'Only the team admin can stop this shared demo wallet.' : 'Only the wallet owner can change these controls.'}
        </p>
        <LinkButton to="/controls" variant="primary" icon="emergency_home" className="w-full">{isOwner ? 'Manage emergency controls' : 'View safety controls'}</LinkButton>
      </CardContent>
    </Card>
  );
}
