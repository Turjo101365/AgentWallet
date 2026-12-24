import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { useApp } from '../../app/providers.jsx';
import { usePolling } from '../../hooks/usePolling.js';
import { get } from '../../lib/api.js';
import { Icon } from './marks.jsx';

const EXAMPLES = ['Send 0.0001 ETH to my approved recipient.', 'Show my recent payments.', 'Help me set up an automatic payment.'];

export function CommandCenter({ status }) {
  const { isOwner, isDemo } = useApp();
  const navigate = useNavigate();
  const [draft, setDraft] = useState('');
  const conversations = usePolling(() => get('/agent/conversations'), 20000, [], { enabled: isOwner || isDemo });
  const llm = status?.llm;

  function open(e) {
    e.preventDefault();
    // Router state, not the URL: the instruction never lands in history or server logs.
    navigate('/agent', { state: { draft: draft.trim() } });
  }

  return (
    <Card tone="ink" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#9fdcb8]/10 blur-2xl" />
      <CardHeader
        eyebrow="Your AI assistant"
        title="What would you like your AI to do?"
        badge={
          llm ? (
            llm.available ? <Badge variant="dark" pulse>AI connected</Badge> : <Badge variant="error">Model unavailable</Badge>
          ) : null
        }
      />
      <CardContent className="pt-4 space-y-5 relative">
        <form onSubmit={open} className="flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-3xl bg-white/10 ring-1 ring-white/20 focus-within:ring-white/60 p-3 transition">
          <Icon name="auto_awesome" className="text-[20px] text-[#9fdcb8]" />
          <input
            aria-label="Ask your AI assistant"
            className="flex-1 min-w-0 bg-transparent text-white placeholder:text-white/45 text-[15px] focus:outline-none py-2"
            placeholder="Tell me what you need…"
            value={draft}
            maxLength={1200}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="h-11 px-4 rounded-full bg-mint text-ink text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-white transition-colors shrink-0">
            Ask AI <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" onClick={() => setDraft(ex)} className="text-[12.5px] rounded-full px-3.5 py-1.5 bg-white/[0.06] text-white/80 hover:bg-white/15 hover:text-white transition-colors">
              {ex}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-2 text-[12px]">
          {[
            ['edit_note', '1. Ask & review', 'Your assistant prepares a payment and checks its risk.'],
            ['draw', '2. Confirm', isDemo ? 'You confirm; the demo wallet signs within its limits.' : 'You approve the exact payment in your wallet.'],
            ['receipt_long', '3. See the receipt', 'Only a verified receipt means the payment was sent.'],
          ].map(([icon, title, body]) => (
            <div key={title} className="rounded-2xl bg-white/[0.05] p-3.5">
              <Icon name={icon} className="text-[19px] text-[#9fdcb8]" />
              <div className="font-bold text-white mt-1.5">{title}</div>
              <div className="text-white/60 leading-snug">{body}</div>
            </div>
          ))}
        </div>
        {llm && !llm.available && <div className="text-[12.5px] text-[#f5c9bb]">No language model configured: {llm.reason}. Every other control works without it.</div>}
        {conversations.data?.length > 0 && (
          <div>
            <div className="eyebrow text-white/50 mb-2">Recent conversations</div>
            <div className="flex flex-wrap gap-2">
              {conversations.data.slice(0, 4).map((c) => (
                <Link key={c.id} to="/agent" state={{ conversationId: c.id }} className="text-[12.5px] rounded-full px-3 py-1.5 ring-1 ring-white/15 text-white/80 hover:ring-white/50 hover:text-white truncate max-w-[260px]">
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
