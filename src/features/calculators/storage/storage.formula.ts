import { field, bytes, rows, sizeUnit, toBytes, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = ['Storage', 'Estimate data volume, retention, replication and overhead for any record or object.', [
  field('records', 'New records/objects per day', 100000), field('recordSize', 'Average size per record/object', 2), sizeUnit('recordUnit','Size unit'),
  field('retentionDays', 'Retention days', 365), field('copies', 'Total copies', 1, 1, undefined, true), field('over', 'Storage overhead %', 0)
], v => {
  const daily = v.records * toBytes(v.recordSize,String(v.recordUnit)), retained = daily*v.retentionDays, provisioned=retained*v.copies*(1+v.over/100);
  return [[['Daily logical storage',bytes(daily)],['Monthly logical storage',bytes(daily*30)],['Annual logical storage',bytes(daily*365)],['Provisioned retention',bytes(provisioned)]],
    [...rows([['Logical data',daily]],bytes),['Retention ('+v.retentionDays+' days)',bytes(retained)]],
    'Daily storage = new records × average record bytes\nRetained storage = daily storage × retention days\nProvisioned = retained × total copies × (1 + overhead/100)',
    'Constant ingestion, no early deletion. For mixed data sizes use a weighted average, or calculate each class separately and add the results. Replicas and overhead are explicit; backups may require additional space.'];
}];
export default definition;
