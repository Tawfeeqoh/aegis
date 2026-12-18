import type {Metadata} from 'next';
import Link from 'next/link';
import {ShieldCheck} from 'lucide-react';
import {PublicFooter, PublicHeader} from '../public-shell';
import '../public.css';

export const metadata: Metadata = {title: 'Terms | AEGIS', description: 'Early-access terms for the AEGIS agent financial-control prototype.'};

export default function TermsPage() {
  return <div className="public-site docs-site"><a className="skip-link" href="#terms-content">Skip to terms</a><PublicHeader/>
    <main className="public-container docs-main legal-main">
      <div className="docs-introduction"><span><ShieldCheck size={20}/>AEGIS terms</span><h1>Terms of Use</h1><p>The rules for using the AEGIS early-access prototype. Last updated 17 December 2026.</p></div>
      <article className="docs-content legal-content" id="terms-content">
        <section><h2>Early access, as-is</h2><p>AEGIS is a hackathon prototype in early access. It lets you set budgets, approved recipients and approval rules for AI agents and test payment requests against those rules. The demo workspace uses fictional demo USD: a settled demo payment does not move real money or cryptocurrency. Native NEAR features run on testnet, and mainnet funding through NEAR Intents is disabled on the hosted app until the funded flow has been verified.</p><p>AEGIS is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind. We do not guarantee that it will be uninterrupted, error-free, secure enough for production use, or fit for custody of real funds. Production authentication, account recovery and a custody security audit are still required before any production use. AEGIS is not a bank, payment institution, custodian or financial adviser, and nothing in it is financial advice.</p></section>

        <section><h2>Who may use it</h2><p>You must be 18 or older to open a workspace. By confirming that and opening a workspace, you agree to these terms and the <Link href="/privacy">Privacy Policy</Link>. If you use AEGIS for an organisation, you confirm you are authorised to do so.</p></section>

        <section><h2>Your session, credentials and wallet</h2><p>AEGIS has no accounts or passwords. Your workspace is tied to a browser session cookie, so anyone with access to that browser session can act as the workspace owner. You are responsible for securing your device and browser, for every agent credential you issue (each is shown once, expires after seven days, and lets that agent submit payment requests within your policy), and for revoking agents and pausing the treasury when access should stop. If you connect a NEAR wallet, you are responsible for your wallet, keys and seed phrase; AEGIS never asks for them, and you should never enter them into AEGIS. If your session cookie is lost, your workspace cannot be recovered.</p></section>

        <section><h2>Your responsibility for agent permissions and approvals</h2><p>You set the financial rules, and you are responsible for them: each agent&apos;s allowance, the shared budget, payment caps, approval threshold and the approved-recipient list. Check the exact recipient, amount, reference and purpose before approving a request. An approval applies to that exact request, and completed transfers, including blockchain transactions you sign in your wallet, generally cannot be recalled or reversed. A context review or risk warning is an aid only; it does not authorise a payment and does not replace your judgement. Keep agent credentials in your agent runner&apos;s server environment, never in public code.</p></section>

        <section><h2>Payment, subscriptions and third-party costs</h2><p>There is currently no charge, subscription or auto-renewal for using AEGIS, and we do not take card payments. If paid plans are introduced, their price, renewal and cancellation terms will be shown before you are asked to pay, and nothing will auto-renew without your agreement. Separate third-party costs can still arise outside AEGIS if you use them, such as blockchain network fees or wallet and quote-provider charges, and those are yours to check and pay.</p></section>

        <section><h2>Acceptable use</h2><p>Do not use AEGIS to break the law, move or conceal illicit funds, impersonate others, attack or overload the service, bypass its policy controls or access another person&apos;s workspace, or submit other people&apos;s personal data without a lawful basis. We may pause, restrict or remove access to a workspace that is misused or that puts the service or others at risk.</p></section>

        <section><h2>Cancellation and deletion</h2><p>There is no account or subscription to cancel. You can stop using AEGIS at any time; before you do, pause the treasury and revoke your agents so no further requests can execute. To ask for your workspace data to be deleted, email <a href="mailto:hello@tawfeeqoh.name.ng">hello@tawfeeqoh.name.ng</a>. Because workspaces are anonymous, we may ask for information that helps us locate yours, and public blockchain records cannot be deleted. We may discontinue the prototype or any feature; where practical we will give notice on this site.</p></section>

        <section><h2>Liability</h2><p>To the fullest extent permitted by law, we are not liable for indirect or consequential loss, lost profits, lost data, or loss arising from your policy settings, approvals, agent or credential misuse, wallet or key loss, third-party networks and providers, or use of this prototype with real funds. Nothing in these terms limits liability that cannot lawfully be limited. You are responsible for losses caused by your breach of these terms.</p></section>

        <section><h2>Changes and contact</h2><p>We may update these terms as the prototype develops. The updated version and date will be posted on this page, and continuing to use AEGIS after a change means you accept it; material changes will be highlighted here before they take effect where practical. These terms are governed by the laws of Nigeria. Questions: <a href="mailto:hello@tawfeeqoh.name.ng">hello@tawfeeqoh.name.ng</a>.</p></section>
      </article>
    </main><PublicFooter/>
  </div>;
}
