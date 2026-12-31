// Explicit channel lanes: unlike generic adjacent-stage fan-out, each queue connects
// only to its own worker, provider and destination. Existing renderer draws the SVG.
import type { VisualTopic, Scene } from '../visual-reference/visual-reference.types';
export function notificationGraph(t: VisualTopic, s: Scene, index: number) {
  const final = t.routeId === 'ntf-17' && index === 2;
  const dispatch = t.routeId === 'ntf-20' && index === 5;
  if (!final && !dispatch) return undefined;
  const head = final ? ['Clients','API gateway','Rate limiter','Validation','Preferences','Priority router'] : ['Priority router'];
  const lanes = [ ['SMS queue','SMS worker','Twilio','Phone'], ['Email queue','Email worker','Email provider','Inbox'], ['iOS queue','iOS worker','APNs','iOS device'], ...(final ? [['Android queue','Android worker','FCM','Android device']] : []) ];
  const stages = head.length + 4;
  const scale = Math.min(1, 596 / (stages - 1) / 148, 0.6);
  const height = 350;
  const coords: {label:string;g:number;x:number;y:number}[] = [];
  const links: [number,number][] = [];
  const add = (label:string,g:number,y:number) => { coords.push({label,g,x:82+g*596/(stages-1),y}); return coords.length-1; };
  head.forEach((label,g) => { const n=add(label,g,170); if(g) links.push([n-1,n]); });
  lanes.forEach((lane,r) => { let last=head.length-1; lane.forEach((label,i) => { const n=add(label,head.length+i,170+(r-(lanes.length-1)/2)*78); links.push([last,n]); last=n; }); });
  return {coords,links,stages,scale,height};
}
