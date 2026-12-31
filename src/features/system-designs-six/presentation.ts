import type {Key} from './model';
export const presentation:Record<Key,{pages:number;tags:string[];groups:[string,number[]][];final:number}>={
 'distributed-logging':{pages:14,tags:['Kafka','Flink','Search','Observability'],groups:[
 ['Requirement Gathering',[0,1]],['Collection & Ingestion',[2,3,4]],['Stream Processing',[5,6,10,11]],['Storage & Monitoring',[7,8]],['Architecture & Reliability',[9,12]]],final:9},
 'rate-limiter':{pages:28,tags:['Token bucket','Redis','Atomic counters','HTTP 429'],groups:[
 ['Introduction',[0,1]],['Requirement Gathering',[2,3]],['Capacity Estimation',[4,5,6]],['High-Level Design',[7,8,9,10]],['Rate Limiting Algorithms',[11,12,13,14,15]],['Trade-offs & Validation',[16,17]]],final:17},
 'url-shortener':{pages:28,tags:['Base62','Unique IDs','Redis','Redirects'],groups:[
 ['Introduction',[0,1]],['Requirement Gathering',[2,3]],['Capacity Estimation',[4,5,6]],['API Design',[7,8]],['High-Level Design',[9,15,16]],['Short Code Generation',[10,11,12,13,14]],['Deep Dive',[17,18]],['Trade-offs & Validation',[19]]],final:19},
 instagram:{pages:33,tags:['Feed fan-out','Object storage','Cache','CDN'],groups:[
 ['Requirement Gathering',[0,1]],['Capacity Estimation',[2,3,4,5]],['API Design',[6,7,8,9,10]],['High-Level Design',[11,12,13,14,15,16,17]],['Deep Dive',[18,19,20,21]],['Trade-offs & Validation',[22]]],final:22},
 notification:{pages:40,tags:['Queues','Preferences','Push','Retries'],groups:[
 ['Introduction',[0,1]],['Requirement Gathering',[2,3]],['Capacity Estimation',[4,5,6,7,8]],['API Design',[9]],['High-Level Design',[10,11,12,13,14,15,16,17,20]],['Deep Dive',[18,19]],['Trade-offs & Validation',[21]]],final:21},
 youtube:{pages:29,tags:['Transcoding','HLS','Object storage','CDN'],groups:[
 ['Requirement Gathering',[0,1]],['Capacity Estimation',[2,3,4,5,6]],['API Design',[7,8]],['High-Level Design',[9,10,11]],['Deep Dive',[12,13,14,15]],['Trade-offs & Validation',[16]]],final:16}
};
