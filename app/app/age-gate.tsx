"use client";
import {useState} from 'react';
import Link from 'next/link';
import Aegis from '../ui';
import '../public.css';

export default function AgeGate() {
  const [confirmed, setConfirmed] = useState(false);
  const [opened, setOpened] = useState(false);
  if (opened) return <Aegis/>;
  return <div className="public-site age-gate-site">
    <main className="public-container age-gate-main">
      <section className="age-gate-card" aria-labelledby="age-gate-title">
        <span className="age-gate-eyebrow">AEGIS workspace</span>
        <h1 id="age-gate-title">Before you open a workspace</h1>
        <p>AEGIS is an early-access prototype that runs on fictional demo funds. Opening a workspace creates an anonymous browser session; there is no account, email or password.</p>
        <label className="age-gate-check" htmlFor="age-confirmation">
          <input id="age-confirmation" type="checkbox" required checked={confirmed} onChange={event => setConfirmed(event.target.checked)}/>
          <span>I confirm I am 18 or older and I agree to the <Link href="/terms">Terms of Use</Link> and <Link href="/privacy">Privacy Policy</Link>.</span>
        </label>
        <button className="public-button age-gate-button" type="button" disabled={!confirmed} onClick={() => {
          document.cookie = `aegis_age_confirmed=1; Max-Age=${60 * 60 * 24 * 30}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
          setOpened(true);
        }}>Open workspace</button>
        <p className="age-gate-note">Under 18? Please do not open a workspace. You can still read the <Link href="/docs">documentation</Link>.</p>
      </section>
    </main>
  </div>;
}
