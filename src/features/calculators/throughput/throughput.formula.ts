import { field, num, rows, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = [
  'Throughput', 'Estimate logical read/write operations and API requests for any workload.',
  [
    { k: 'mode', l: 'Input method', v: 'Daily operations', options: ['Daily operations', 'Per active client'] },
    { ...field('readDaily', 'Read operations/day', 1000000), visibleWhen: {key:'mode',value:'Daily operations'} },
    { ...field('writeDaily', 'Write operations/day', 100000), visibleWhen: {key:'mode',value:'Daily operations'} },
    { ...field('activeClients', 'Daily active users/clients', 10000), visibleWhen: {key:'mode',value:'Per active client'} },
    { ...field('readsPerClient', 'Reads per client/day', 100), visibleWhen: {key:'mode',value:'Per active client'} },
    { ...field('writesPerClient', 'Writes per client/day', 10), visibleWhen: {key:'mode',value:'Per active client'} },
    field('readBatch', 'Read operations per request', 1, 1),
    field('writeBatch', 'Write operations per request', 1, 1),
    field('peak', 'Peak multiplier', 3, 1)
  ], v => {
    const direct = String(v.mode) === 'Daily operations';
    const r = direct ? v.readDaily : v.activeClients * v.readsPerClient;
    const w = direct ? v.writeDaily : v.activeClients * v.writesPerClient;
    const ra = r / v.readBatch, wa = w / v.writeBatch, total = ra + wa;
    return [[['Average read RPS', num(ra/86400)], ['Average write RPS', num(wa/86400)], ['Total average RPS', num(total/86400)], ['Total peak RPS', num(total/86400*v.peak)]],
      rows([['Read operations',r],['Write operations',w],['Read requests',ra],['Write requests',wa],['Total requests',total]],num),
      'Daily operations = active clients × operations per client (or direct daily input)\nRead requests = reads ÷ read batch size\nWrite requests = writes ÷ write batch size\nAverage RPS = total daily requests ÷ 86,400\nPeak RPS = average RPS × peak multiplier',
      'Use average operations per API request. Read/write operations are logical workload events, not necessarily physical database I/O. Assumes constant daily totals and full average batches.'];
  }
];
export default definition;
