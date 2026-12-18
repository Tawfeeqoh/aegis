import type {Metadata} from 'next';
import Link from 'next/link';
import {ShieldCheck} from 'lucide-react';
import {PublicFooter, PublicHeader} from '../public-shell';
import '../public.css';

export const metadata: Metadata = {title: 'Privacy | AEGIS', description: 'How AEGIS handles workspace, agent, policy and payment-request data.'};

export default function PrivacyPage() {
  return <div className="public-site docs-site"><a className="skip-link" href="#privacy-content">Skip to privacy policy</a><PublicHeader/>
    <main className="public-container docs-main legal-main">
      <div className="docs-introduction"><span><ShieldCheck size={20}/>AEGIS privacy</span><h1>Privacy Policy</h1><p>What AEGIS stores, why, who processes it, and the choices you have. Last updated 17 December 2026.</p></div>
      <article className="docs-content legal-content" id="privacy-content">
        <section><h2>The short version</h2><p>AEGIS is an early-access prototype for financial control of AI agents. It has no user accounts, no waitlist, no email or password sign-up, and no profile pictures. Opening a workspace creates an anonymous browser session instead. The workspace runs on fictional demo funds, with optional NEAR testnet and other integrations described below.</p><p>We do not sell personal data. AEGIS does not use Hotjar, Microsoft Clarity, the Meta pixel, Google Analytics or advertising trackers, and its fonts are self-hosted, so visiting this site does not load Google Fonts.</p></section>

        <section><h2>Data we process</h2>
          <h3>Session and age-confirmation cookies</h3>
          <p>When you open a workspace, we set a strictly necessary, httpOnly session cookie (<code>aegis_session</code>) for up to 30 days. Only a hash of that session value is used to identify your workspace in our database. Before a new workspace is created, we also set a cookie recording that you confirmed you are 18 or older and accepted the <Link href="/terms">Terms</Link> and this policy. Anyone with access to your browser session can open that workspace, so keep your device and browser profile secure. If the session cookie is lost, the workspace cannot be recovered, because there is no account or email address to recover it with.</p>
          <h3>Workspace, agent and policy data</h3>
          <p>Your workspace record holds the data you and your agents submit: agent names, roles and spending limits; your policy, including budgets, payment caps, approval thresholds and approved recipient account names; payment requests, including recipient, amount, reference and the purpose or memo you write; approval, rejection and expiry decisions; audit-log entries; attack-lab results; and any NEAR contract or owner account names you configure. Do not put passwords, private keys, seed phrases or other people&apos;s personal data in agent names, references or memos.</p>
          <h3>Agent credentials</h3>
          <p>If you issue an agent credential, it is shown once and expires after seven days. We store only a cryptographic digest (hash) of the credential, the workspace and agent it belongs to, and its expiry. Revoking an agent blocks its credential.</p>
          <h3>Optional wallet and integration data</h3>
          <p>You can use the demo workspace without a wallet. If you choose to connect a NEAR wallet, the wallet provider handles sign-in and signing, and AEGIS reads the connected account name and transaction results. AEGIS never asks for or receives your seed phrase or private keys. If you enable context review, NEAR AI Cloud receives the agent&apos;s responsibility, the recipient, amount, purpose and recent request count for that payment request, and its review is stored with the request. If you request a NEAR Intents quote or use Chain Signatures, the amounts, recipients and account names needed for that quote or signature are sent to the relevant network services. Blockchain transactions and account names are public on their networks.</p>
          <h3>Technical data</h3>
          <p>Our hosting and database providers process standard technical data needed to run and secure the service, such as IP address, browser and device information, request times and error logs. If you email us, we process your email address and the contents of your message so we can reply.</p>
        </section>

        <section><h2>Why we process it</h2><p>We process this data to create and run your workspace, apply the financial rules you set, record decisions in the audit log, secure agent credentials, provide the optional integrations you switch on, respond to your messages, and keep the prototype working and safe. Where the Nigeria Data Protection Act 2023 (NDPA) requires a lawful basis, we rely on the steps needed to provide the service you asked for, our legitimate interests in operating and securing it, compliance with legal obligations, and your consent where we ask for it, including for the cross-border processing described next. You can withdraw consent at any time by stopping use and asking us to delete your workspace, although that may mean we can no longer provide it.</p></section>

        <section><h2>Processors and processing outside Nigeria</h2><p>AEGIS is hosted on Vercel and stores workspace records in a Supabase database. Optional features use NEAR network services and RPC providers, the MyNearWallet wallet, NEAR AI Cloud for context review, and NEAR Intents (1Click) for quotes. These providers may process data on servers outside Nigeria. Where personal data is transferred outside Nigeria, we do so on the basis permitted by section 41 of the NDPA, principally your consent to the processing needed to provide the service you requested, and we limit what is sent to what each feature needs. Public blockchain data, once recorded on a network, cannot be edited or deleted by us.</p></section>

        <section><h2>How long we keep it</h2><p>Your session cookie lasts up to 30 days. Workspace data, including payment requests and the audit log, is kept while the workspace exists so the record of each decision stays inspectable. Agent credential digests stop working at expiry, after seven days. Because this is a prototype without accounts, workspace data is not automatically deleted when the cookie expires. Email <a href="mailto:hello@tawfeeqoh.name.ng">hello@tawfeeqoh.name.ng</a> to ask for deletion; because workspaces are anonymous, we may ask for information that helps us locate yours, and we may not be able to identify it if you no longer have the session. We may keep limited records where the law requires it or to resolve disputes.</p></section>

        <section><h2>Your rights</h2><p>Under the NDPA you may ask to access your personal data, correct it, delete it, restrict or object to its processing, receive it in a portable form, and withdraw consent you have given. Email <a href="mailto:hello@tawfeeqoh.name.ng">hello@tawfeeqoh.name.ng</a> and we will respond within a reasonable time; we may need to verify that the request relates to your workspace. If you are unhappy with how we handle your data, you may complain to the Nigeria Data Protection Commission (NDPC).</p></section>

        <section><h2>Age limit</h2><p>AEGIS workspaces are for people aged 18 or older. If you are under 18, do not open a workspace. If you believe a child has submitted personal data to AEGIS, contact us and we will delete it where we can identify it.</p></section>

        <section><h2>Security and changes</h2><p>Session cookies are httpOnly, credential values are stored only as digests, and workspace access is scoped to your session. AEGIS is still a prototype: production authentication, account recovery and a custody security audit are not in place, so do not store real funds or sensitive personal data in it. If this policy changes, we will update this page and its date, and material changes will be highlighted here before they take effect where practical.</p><p>Questions about privacy: <a href="mailto:hello@tawfeeqoh.name.ng">hello@tawfeeqoh.name.ng</a>.</p></section>
      </article>
    </main><PublicFooter/>
  </div>;
}
