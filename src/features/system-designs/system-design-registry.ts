import type { Scene, VisualTopic } from '../visual-reference/visual-reference.types';
import sd_airbnb_0 from './airbnb/topics/functional-requirements.json';
import sd_airbnb_1 from './airbnb/topics/non-functional-requirements.json';
import sd_airbnb_2 from './airbnb/topics/dau-mau.json';
import sd_airbnb_3 from './airbnb/topics/throughput.json';
import sd_airbnb_4 from './airbnb/topics/storage.json';
import sd_airbnb_5 from './airbnb/topics/cache-memory.json';
import sd_airbnb_6 from './airbnb/topics/network-bandwidth.json';
import sd_airbnb_7 from './airbnb/topics/api-add-property.json';
import sd_airbnb_8 from './airbnb/topics/api-view-bookings.json';
import sd_airbnb_9 from './airbnb/topics/api-search-properties.json';
import sd_airbnb_10 from './airbnb/topics/api-view-property.json';
import sd_airbnb_11 from './airbnb/topics/api-book-property.json';
import sd_airbnb_12 from './airbnb/topics/hld-add-property.json';
import sd_airbnb_13 from './airbnb/topics/hld-view-bookings.json';
import sd_airbnb_14 from './airbnb/topics/hld-search-properties.json';
import sd_airbnb_15 from './airbnb/topics/hld-view-property.json';
import sd_airbnb_16 from './airbnb/topics/hld-book-property.json';
import sd_airbnb_17 from './airbnb/topics/database-selection.json';
import sd_airbnb_18 from './airbnb/topics/data-modeling.json';
import sd_airbnb_19 from './airbnb/topics/concurrent-booking-updates.json';
import sd_airbnb_20 from './airbnb/topics/final-architecture-trade-offs.json';
import sd_search_0 from './search-systems/topics/functional-requirements.json';
import sd_search_1 from './search-systems/topics/non-functional-requirements.json';
import sd_search_2 from './search-systems/topics/dau-mau.json';
import sd_search_3 from './search-systems/topics/throughput.json';
import sd_search_4 from './search-systems/topics/storage.json';
import sd_search_5 from './search-systems/topics/cache-memory.json';
import sd_search_6 from './search-systems/topics/network-bandwidth.json';
import sd_search_7 from './search-systems/topics/api-search.json';
import sd_search_8 from './search-systems/topics/hld-suboptimal-search.json';
import sd_search_9 from './search-systems/topics/hld-search-indexing.json';
import sd_search_10 from './search-systems/topics/hld-fuzzy-search.json';
import sd_search_11 from './search-systems/topics/hld-ranking.json';
import sd_search_12 from './search-systems/topics/hld-final-search-design.json';
import sd_search_13 from './search-systems/topics/database-selection.json';
import sd_search_14 from './search-systems/topics/data-modeling.json';
import sd_search_15 from './search-systems/topics/query-correction-service.json';
import sd_search_16 from './search-systems/topics/elasticsearch.json';
import sd_search_17 from './search-systems/topics/final-architecture-trade-offs.json';
import sd_whatsapp_0 from './whatsapp/topics/functional-requirements.json';
import sd_whatsapp_1 from './whatsapp/topics/non-functional-requirements.json';
import sd_whatsapp_2 from './whatsapp/topics/dau-mau.json';
import sd_whatsapp_3 from './whatsapp/topics/throughput.json';
import sd_whatsapp_4 from './whatsapp/topics/storage.json';
import sd_whatsapp_5 from './whatsapp/topics/cache-memory.json';
import sd_whatsapp_6 from './whatsapp/topics/network-bandwidth.json';
import sd_whatsapp_7 from './whatsapp/topics/api-one-to-one-messaging.json';
import sd_whatsapp_8 from './whatsapp/topics/api-message-status.json';
import sd_whatsapp_9 from './whatsapp/topics/api-online-status.json';
import sd_whatsapp_10 from './whatsapp/topics/api-group-messaging.json';
import sd_whatsapp_11 from './whatsapp/topics/hld-websocket-connection.json';
import sd_whatsapp_12 from './whatsapp/topics/hld-one-to-one-messaging.json';
import sd_whatsapp_13 from './whatsapp/topics/hld-offline-client.json';
import sd_whatsapp_14 from './whatsapp/topics/hld-final-one-to-one-design.json';
import sd_whatsapp_15 from './whatsapp/topics/hld-images-videos-documents.json';
import sd_whatsapp_16 from './whatsapp/topics/hld-message-status.json';
import sd_whatsapp_17 from './whatsapp/topics/hld-online-status.json';
import sd_whatsapp_18 from './whatsapp/topics/hld-group-messages.json';
import sd_whatsapp_19 from './whatsapp/topics/database-selection.json';
import sd_whatsapp_20 from './whatsapp/topics/data-modeling.json';
import sd_whatsapp_21 from './whatsapp/topics/end-to-end-encryption.json';
import sd_whatsapp_22 from './whatsapp/topics/final-architecture-trade-offs.json';
type RawScene = { step:string; phase:string; title:string; explanation:string; keyIdea:string; takeaways:string[]; flow:string; code?:string|null; simulation?:string|null; sections?:{type:string; title:string; content:string}[] };
type RawTopic = { id:string; routeId:string; title:string; group:string; subtitle:string; scenes:RawScene[] };
export function normalizeSystemDesignTopic(t:RawTopic):VisualTopic {
  return {...t,id:'generic',scenes:t.scenes.map(s => [s.step,s.phase,s.title,s.explanation,s.keyIdea,s.takeaways,s.flow,s.code??null,s.simulation??null,s.sections??[]] as unknown as Scene)};
}
export const systemDesignTopics:Record<string,VisualTopic> = {
  'sd-airbnb-0': normalizeSystemDesignTopic(sd_airbnb_0),
  'sd-airbnb-1': normalizeSystemDesignTopic(sd_airbnb_1),
  'sd-airbnb-2': normalizeSystemDesignTopic(sd_airbnb_2),
  'sd-airbnb-3': normalizeSystemDesignTopic(sd_airbnb_3),
  'sd-airbnb-4': normalizeSystemDesignTopic(sd_airbnb_4),
  'sd-airbnb-5': normalizeSystemDesignTopic(sd_airbnb_5),
  'sd-airbnb-6': normalizeSystemDesignTopic(sd_airbnb_6),
  'sd-airbnb-7': normalizeSystemDesignTopic(sd_airbnb_7),
  'sd-airbnb-8': normalizeSystemDesignTopic(sd_airbnb_8),
  'sd-airbnb-9': normalizeSystemDesignTopic(sd_airbnb_9),
  'sd-airbnb-10': normalizeSystemDesignTopic(sd_airbnb_10),
  'sd-airbnb-11': normalizeSystemDesignTopic(sd_airbnb_11),
  'sd-airbnb-12': normalizeSystemDesignTopic(sd_airbnb_12),
  'sd-airbnb-13': normalizeSystemDesignTopic(sd_airbnb_13),
  'sd-airbnb-14': normalizeSystemDesignTopic(sd_airbnb_14),
  'sd-airbnb-15': normalizeSystemDesignTopic(sd_airbnb_15),
  'sd-airbnb-16': normalizeSystemDesignTopic(sd_airbnb_16),
  'sd-airbnb-17': normalizeSystemDesignTopic(sd_airbnb_17),
  'sd-airbnb-18': normalizeSystemDesignTopic(sd_airbnb_18),
  'sd-airbnb-19': normalizeSystemDesignTopic(sd_airbnb_19),
  'sd-airbnb-20': normalizeSystemDesignTopic(sd_airbnb_20),
  'sd-search-0': normalizeSystemDesignTopic(sd_search_0),
  'sd-search-1': normalizeSystemDesignTopic(sd_search_1),
  'sd-search-2': normalizeSystemDesignTopic(sd_search_2),
  'sd-search-3': normalizeSystemDesignTopic(sd_search_3),
  'sd-search-4': normalizeSystemDesignTopic(sd_search_4),
  'sd-search-5': normalizeSystemDesignTopic(sd_search_5),
  'sd-search-6': normalizeSystemDesignTopic(sd_search_6),
  'sd-search-7': normalizeSystemDesignTopic(sd_search_7),
  'sd-search-8': normalizeSystemDesignTopic(sd_search_8),
  'sd-search-9': normalizeSystemDesignTopic(sd_search_9),
  'sd-search-10': normalizeSystemDesignTopic(sd_search_10),
  'sd-search-11': normalizeSystemDesignTopic(sd_search_11),
  'sd-search-12': normalizeSystemDesignTopic(sd_search_12),
  'sd-search-13': normalizeSystemDesignTopic(sd_search_13),
  'sd-search-14': normalizeSystemDesignTopic(sd_search_14),
  'sd-search-15': normalizeSystemDesignTopic(sd_search_15),
  'sd-search-16': normalizeSystemDesignTopic(sd_search_16),
  'sd-search-17': normalizeSystemDesignTopic(sd_search_17),
  'sd-whatsapp-0': normalizeSystemDesignTopic(sd_whatsapp_0),
  'sd-whatsapp-1': normalizeSystemDesignTopic(sd_whatsapp_1),
  'sd-whatsapp-2': normalizeSystemDesignTopic(sd_whatsapp_2),
  'sd-whatsapp-3': normalizeSystemDesignTopic(sd_whatsapp_3),
  'sd-whatsapp-4': normalizeSystemDesignTopic(sd_whatsapp_4),
  'sd-whatsapp-5': normalizeSystemDesignTopic(sd_whatsapp_5),
  'sd-whatsapp-6': normalizeSystemDesignTopic(sd_whatsapp_6),
  'sd-whatsapp-7': normalizeSystemDesignTopic(sd_whatsapp_7),
  'sd-whatsapp-8': normalizeSystemDesignTopic(sd_whatsapp_8),
  'sd-whatsapp-9': normalizeSystemDesignTopic(sd_whatsapp_9),
  'sd-whatsapp-10': normalizeSystemDesignTopic(sd_whatsapp_10),
  'sd-whatsapp-11': normalizeSystemDesignTopic(sd_whatsapp_11),
  'sd-whatsapp-12': normalizeSystemDesignTopic(sd_whatsapp_12),
  'sd-whatsapp-13': normalizeSystemDesignTopic(sd_whatsapp_13),
  'sd-whatsapp-14': normalizeSystemDesignTopic(sd_whatsapp_14),
  'sd-whatsapp-15': normalizeSystemDesignTopic(sd_whatsapp_15),
  'sd-whatsapp-16': normalizeSystemDesignTopic(sd_whatsapp_16),
  'sd-whatsapp-17': normalizeSystemDesignTopic(sd_whatsapp_17),
  'sd-whatsapp-18': normalizeSystemDesignTopic(sd_whatsapp_18),
  'sd-whatsapp-19': normalizeSystemDesignTopic(sd_whatsapp_19),
  'sd-whatsapp-20': normalizeSystemDesignTopic(sd_whatsapp_20),
  'sd-whatsapp-21': normalizeSystemDesignTopic(sd_whatsapp_21),
  'sd-whatsapp-22': normalizeSystemDesignTopic(sd_whatsapp_22),
};
