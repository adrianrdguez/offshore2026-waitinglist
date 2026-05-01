'use server';

export type WaitlistState =
  | { status: 'idle' }
  | { status: 'success'; email: string }
  | { status: 'error'; message: string };

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const email = String(formData.get('email') ?? '').trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: "Hmm, that doesn't look right." };
  }

  // TODO: persist signup — Vercel Postgres / KV / email provider via Marketplace.
  console.log('[waitlist] new signup:', email);

  return { status: 'success', email };
}
