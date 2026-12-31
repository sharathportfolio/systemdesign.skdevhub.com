import type { VisualTopic } from '../visual-reference/visual-reference.types';
import { normalizeNotificationTopic } from './normalize-notification-topic';
import topic0 from './topics/system-overview.json';
import topic1 from './topics/why-notifications-are-required.json';
import topic2 from './topics/functional-requirements.json';
import topic3 from './topics/non-functional-requirements.json';
import topic4 from './topics/dau-mau.json';
import topic5 from './topics/throughput.json';
import topic6 from './topics/storage.json';
import topic7 from './topics/cache-memory.json';
import topic8 from './topics/network-bandwidth.json';
import topic9 from './topics/send-notification-api.json';
import topic10 from './topics/basic-notification-flow.json';
import topic11 from './topics/problems-with-basic-design.json';
import topic12 from './topics/validation-prioritization.json';
import topic13 from './topics/rate-limiting.json';
import topic14 from './topics/user-preferences.json';
import topic15 from './topics/channel-specific-delivery.json';
import topic16 from './topics/reorganizing-services.json';
import topic17 from './topics/message-queues-decoupling.json';
import topic18 from './topics/database-selection.json';
import topic19 from './topics/data-modeling.json';
import topic20 from './topics/complete-notification-scenario.json';
import topic21 from './topics/retries-deduplication-failure-recovery.json';

export const notificationTopics: Record<string, VisualTopic> = {
  'ntf-0': normalizeNotificationTopic(topic0),
  'ntf-1': normalizeNotificationTopic(topic1),
  'ntf-2': normalizeNotificationTopic(topic2),
  'ntf-3': normalizeNotificationTopic(topic3),
  'ntf-4': normalizeNotificationTopic(topic4),
  'ntf-5': normalizeNotificationTopic(topic5),
  'ntf-6': normalizeNotificationTopic(topic6),
  'ntf-7': normalizeNotificationTopic(topic7),
  'ntf-8': normalizeNotificationTopic(topic8),
  'ntf-9': normalizeNotificationTopic(topic9),
  'ntf-10': normalizeNotificationTopic(topic10),
  'ntf-11': normalizeNotificationTopic(topic11),
  'ntf-12': normalizeNotificationTopic(topic12),
  'ntf-13': normalizeNotificationTopic(topic13),
  'ntf-14': normalizeNotificationTopic(topic14),
  'ntf-15': normalizeNotificationTopic(topic15),
  'ntf-16': normalizeNotificationTopic(topic16),
  'ntf-17': normalizeNotificationTopic(topic17),
  'ntf-18': normalizeNotificationTopic(topic18),
  'ntf-19': normalizeNotificationTopic(topic19),
  'ntf-20': normalizeNotificationTopic(topic20),
  'ntf-21': normalizeNotificationTopic(topic21),
};
