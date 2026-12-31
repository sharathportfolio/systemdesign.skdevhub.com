import { field, num, bytes, rows, sizeUnit, toBytes, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = ['Network bandwidth', 'Estimate inbound and outbound traffic for any service or data transfer.', [
  field('incoming', 'Incoming transfers/day', 1000000), field('incomingSize', 'Average incoming payload size', 2), sizeUnit('incomingUnit','Incoming size unit'),
  field('outgoing', 'Outgoing transfers/day', 1000000), field('outgoingSize', 'Average outgoing payload size', 10), sizeUnit('outgoingUnit','Outgoing size unit'), field('peak','Peak multiplier',3,1)
], v=>{
  const i=v.incoming*toBytes(v.incomingSize,String(v.incomingUnit)),e=v.outgoing*toBytes(v.outgoingSize,String(v.outgoingUnit));
  return [[['Average ingress',bytes(i/86400)+'/s'],['Average egress',bytes(e/86400)+'/s'],['Peak ingress',bytes(i/86400*v.peak)+'/s'],['Peak egress',bytes(e/86400*v.peak)+'/s']],
  [...rows([['Ingress data',i],['Egress data',e],['Total data',i+e]],bytes),['Average bandwidth (Mbps)',num(i/86400*8/1e6),num(e/86400*8/1e6),num((i+e)/86400*8/1e6)],['Peak bandwidth (Mbps)',num(i/86400*8/1e6*v.peak),num(e/86400*8/1e6*v.peak),num((i+e)/86400*8/1e6*v.peak)]],
  'Daily bytes = transfer count × average payload bytes\nAverage bytes/s = daily bytes ÷ 86,400\nBits/s = bytes/s × 8\nPeak bandwidth = average bandwidth × peak multiplier',
  'Includes only the specified payloads; account for protocol overhead, compression, retransmissions and additional internal traffic separately.'];
}];
export default definition;
