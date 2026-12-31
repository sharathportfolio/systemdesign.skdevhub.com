export const defaults = { clients: 1000, per: 50000, peak: 5, years: 10, filter: 15 };
export type CapacityInputs = typeof defaults;
export function estimate(m: CapacityInputs) {
  if (Object.values(m).some(n => !Number.isFinite(n) || n < 0) || m.filter > 100 || m.peak < 1) throw new Error('Invalid workload assumptions');
  const daily = m.clients * m.per;
  const bytes = daily * (0.3 * 500 + 0.4 * 5000 + 0.3 * 1000);
  const gb = bytes / 1e9;
  return { daily, avg: daily / 86400, peak: daily / 86400 * m.peak, gb,
    retainedTB: gb * 365 * m.years / 1000, cacheGB: gb * 0.01,
    ingressMBps: bytes / 86400 / 1e6, egressMBps: bytes * (1 - m.filter / 100) / 86400 / 1e6,
    eligible: daily * (1 - m.filter / 100) };
}
export const messages = [
  ['OTP for login','SMS',7,'High'], ['Order confirmation','Email',3,'Normal'],
  ['Flash sale promotion','Android push',1,'Low'], ['Password reset','Email',7,'Medium'],
  ['Unusual login alert','iOS push',7,'High'], ['Shipping update','SMS',2,'Normal'],
  ['Product launch','Email',3,'Low'],
] as const;
export const stages = ['Received','Allowed','Validated','Eligible','Queued','Provider accepted (simulated)','Delivered (simulated)'];
export const stageNotes = ['Seven requests enter the API gateway.','The flash sale promotion exceeds its quota.','The shipping update has an invalid destination.','The launch email is opted out; order confirmation requests a different channel.','Three eligible notifications enter channel queues.','Workers submit them to their providers.','Three simulated deliveries complete.'];
export const remaining = (step: number) => messages.filter(m => m[2] > step).length;
export function quotaAllowed(limit: number, used: number) {
  if (![limit,used].every(n => Number.isSafeInteger(n) && n >= 0)) throw new Error('Enter nonnegative whole numbers');
  return used < limit;
}
export function eligible(channel: string, category: string, marketing: boolean, email: boolean) {
  return (category !== 'Marketing' || marketing) && (channel !== 'Email' || email);
}
