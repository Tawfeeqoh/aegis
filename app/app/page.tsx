import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import Aegis from '../ui';
import AgeGate from './age-gate';
export const metadata: Metadata = {title: 'Workspace | AEGIS', robots: {index: false, follow: false}};

export default async function WorkspacePage({searchParams}: {searchParams: Promise<Record<string, string | string[] | undefined>>}) {
  const allowed = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';
  const params = allowed ? await searchParams : {};
  const fixture = typeof params.fixture === 'string' && ['empty', 'one', 'worst', '1000'].includes(params.fixture) ? params.fixture : undefined;
  if (fixture) return <Aegis fixture={fixture}/>;
  const jar = await cookies();
  const returning = Boolean(jar.get('aegis_session')?.value || jar.get('aegis_age_confirmed')?.value);
  return returning ? <Aegis/> : <AgeGate/>;
}
