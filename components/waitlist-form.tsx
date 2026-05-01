'use client';

import { useActionState, useState } from 'react';
import { joinWaitlist, type WaitlistState } from '@/app/actions';

const INITIAL: WaitlistState = { status: 'idle' };

export function WaitlistForm() {
  const [state, formAction, isPending] = useActionState(joinWaitlist, INITIAL);
  const [email, setEmail] = useState('');

  const isSuccess = state.status === 'success';
  const isError = state.status === 'error' && !isPending;
  const formClass = isPending ? 'submitting' : isSuccess ? 'success' : isError ? 'error' : 'idle';

  return (
    <form className={`form ${formClass}`} action={formAction} noValidate>
      <div className="field-row">
        <input
          name="email"
          type="email"
          className="email-input"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isPending || isSuccess}
          aria-label="Email address"
          autoComplete="email"
          spellCheck={false}
        />
        <button type="submit" className="cta" disabled={isPending || isSuccess}>
          <span className="cta-label">
            {isSuccess ? "You're in" : isPending ? 'Joining…' : 'Join the lineup'}
          </span>
          <span className="cta-arrow" aria-hidden="true">
            {isSuccess ? '✓' : '→'}
          </span>
        </button>
      </div>
      <div className="form-meta">
        {isError ? (
          <span className="error-msg">{state.message}</span>
        ) : isSuccess ? (
          <span className="success-msg">Welcome. Check your inbox for a confirmation.</span>
        ) : (
          <span>Founding 500 get a free year + early TestFlight access.</span>
        )}
      </div>
    </form>
  );
}
