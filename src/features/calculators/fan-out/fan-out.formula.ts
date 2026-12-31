import {field, short, rows, type CalculatorDefinition} from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = ['Fan-out', 'Estimate downstream deliveries or write amplification for any event-driven workload.', [
  field('events','Source events/day',100000), field('pushPct','Eager fan-out events %',80,0,100), field('eagerRecipients','Average recipients per eager event',10), field('deferredRecipients','Average recipients per deferred event',100), field('entrySize','Bytes per materialized delivery',128)
], v=>{
  const eager=v.events*v.pushPct/100*v.eagerRecipients, all=eager+v.events*(1-v.pushPct/100)*v.deferredRecipients;
  return [[['Eager deliveries/day',short(eager)],['Eager deliveries/s',short(eager/86400)],['All-eager deliveries/day',short(all)],['Eager deliveries avoided/day',short(all-eager)]], rows([['Eager deliveries',eager],['All-eager deliveries',all],['Eager delivery bytes',eager*v.entrySize]]),
    'Eager deliveries = events × eager fraction × average eager recipients\nAll-eager deliveries = eager deliveries + deferred events × average deferred recipients',
    'Deferred processing shifts work to later reads or delivery paths; it does not necessarily eliminate work. Use measured recipient distributions for hot keys and extreme fan-out.'];
}];
export default definition;
