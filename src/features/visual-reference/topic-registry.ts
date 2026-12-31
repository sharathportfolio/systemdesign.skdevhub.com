import { sixDesignTopics } from '../system-designs-six/registry';
import { systemDesignTopics } from '../system-designs/system-design-registry';
import step_5 from './topics/framework/bottlenecks-trade-offs.json';
import step_4 from './topics/framework/deep-dive-low-level-design.json';
import step_3 from './topics/framework/high-level-design.json';
import step_2 from './topics/framework/api-design.json';
import step_1 from './topics/framework/capacity-estimation.json';
import step_0 from './topics/framework/requirement-gathering.json';
import concept_0 from './topics/fundamentals/latency.json';
import concept_1 from './topics/fundamentals/throughput.json';
import concept_2 from './topics/fundamentals/scalability.json';
import concept_3 from './topics/fundamentals/vertical-scaling.json';
import concept_4 from './topics/fundamentals/horizontal-scaling.json';
import concept_5 from './topics/fundamentals/availability.json';
import concept_6 from './topics/fundamentals/reliability.json';
import concept_7 from './topics/fundamentals/cap-theorem.json';
import concept_8 from './topics/fundamentals/consistency-models.json';
import concept_9 from './topics/fundamentals/sla-slo-sli.json';
import concept_10 from './topics/fundamentals/capacity-estimation.json';
import concept_11 from './topics/networking-architecture/dns.json';
import concept_12 from './topics/networking-architecture/http-https.json';
import concept_13 from './topics/networking-architecture/tcp-udp.json';
import concept_14 from './topics/networking-architecture/load-balancer.json';
import concept_15 from './topics/networking-architecture/forward-proxy.json';
import concept_16 from './topics/networking-architecture/reverse-proxy.json';
import concept_17 from './topics/networking-architecture/api-gateway.json';
import concept_18 from './topics/networking-architecture/rest-api.json';
import concept_19 from './topics/networking-architecture/graphql.json';
import concept_20 from './topics/networking-architecture/grpc.json';
import concept_21 from './topics/networking-architecture/websockets.json';
import concept_22 from './topics/networking-architecture/server-sent-events.json';
import concept_23 from './topics/networking-architecture/monolith.json';
import concept_24 from './topics/networking-architecture/microservices.json';
import concept_25 from './topics/networking-architecture/serverless.json';
import concept_26 from './topics/networking-architecture/ingress-egress.json';
import concept_27 from './topics/databases-storage/sql-vs-nosql.json';
import concept_28 from './topics/databases-storage/acid-base.json';
import concept_29 from './topics/databases-storage/database-indexing.json';
import concept_30 from './topics/databases-storage/compound-indexes.json';
import concept_31 from './topics/databases-storage/replication.json';
import concept_32 from './topics/databases-storage/sharding-partitioning.json';
import concept_33 from './topics/databases-storage/consistent-hashing.json';
import concept_34 from './topics/databases-storage/normalization-denormalization.json';
import concept_35 from './topics/databases-storage/graph-database.json';
import concept_36 from './topics/databases-storage/key-value-database.json';
import concept_37 from './topics/databases-storage/data-modeling.json';
import concept_38 from './topics/databases-storage/object-storage.json';
import concept_39 from './topics/databases-storage/pre-signed-urls.json';
import concept_40 from './topics/databases-storage/hot-partitions.json';
import concept_41 from './topics/caching-performance/caching-redis.json';
import concept_42 from './topics/caching-performance/cache-hit-miss.json';
import concept_43 from './topics/caching-performance/cache-aside.json';
import concept_44 from './topics/caching-performance/read-through-write-through.json';
import concept_45 from './topics/caching-performance/write-back.json';
import concept_46 from './topics/caching-performance/cache-invalidation.json';
import concept_47 from './topics/caching-performance/ttl-eviction.json';
import concept_48 from './topics/caching-performance/lru-lfu.json';
import concept_49 from './topics/caching-performance/cache-stampede-coalescing.json';
import concept_50 from './topics/caching-performance/redis-cluster.json';
import concept_51 from './topics/caching-performance/cdn.json';
import concept_52 from './topics/caching-performance/pagination.json';
import concept_53 from './topics/caching-performance/connection-pooling.json';
import concept_54 from './topics/distributed-systems/message-queues.json';
import concept_55 from './topics/distributed-systems/producers-consumers-workers.json';
import concept_56 from './topics/distributed-systems/kafka.json';
import concept_57 from './topics/distributed-systems/pub-sub.json';
import concept_58 from './topics/distributed-systems/event-driven-architecture.json';
import concept_59 from './topics/distributed-systems/transactional-outbox.json';
import concept_60 from './topics/distributed-systems/dead-letter-queues.json';
import concept_61 from './topics/distributed-systems/fan-out-on-write.json';
import concept_62 from './topics/distributed-systems/fan-out-on-read.json';
import concept_63 from './topics/distributed-systems/hybrid-fan-out.json';
import concept_64 from './topics/distributed-systems/celebrity-problem.json';
import concept_65 from './topics/distributed-systems/chronological-ordering.json';
import concept_66 from './topics/distributed-systems/idempotency-deduplication.json';
import concept_67 from './topics/distributed-systems/distributed-locks.json';
import concept_68 from './topics/distributed-systems/distributed-id-generation.json';
import concept_69 from './topics/distributed-systems/base62-hashing.json';
import concept_70 from './topics/distributed-systems/media-processing.json';
import concept_71 from './topics/distributed-systems/adaptive-bitrate-streaming.json';
import concept_72 from './topics/reliability-security/rate-limiting.json';
import concept_73 from './topics/reliability-security/token-bucket-leaky-bucket.json';
import concept_74 from './topics/reliability-security/timeouts-retries-backoff.json';
import concept_75 from './topics/reliability-security/circuit-breaker.json';
import concept_76 from './topics/reliability-security/fault-tolerance-failover.json';
import concept_77 from './topics/reliability-security/multi-zone-deployment.json';
import concept_78 from './topics/reliability-security/authentication-authorization.json';
import concept_79 from './topics/reliability-security/jwt-oauth-2-0.json';
import concept_80 from './topics/reliability-security/observability.json';
import concept_81 from './topics/reliability-security/health-checks.json';
import concept_82 from './topics/reliability-security/backpressure-load-shedding.json';
import concept_83 from './topics/reliability-security/graceful-degradation.json';
import concept_84 from './topics/reliability-security/disaster-recovery.json';
import concept_85 from './topics/reliability-security/load-testing.json';
import ig_0 from './topics/instagram-newsfeed/system-overview.json';
import ig_1 from './topics/instagram-newsfeed/requirement-gathering.json';
import ig_2 from './topics/instagram-newsfeed/capacity-estimation.json';
import ig_3 from './topics/instagram-newsfeed/storage-estimation.json';
import ig_4 from './topics/instagram-newsfeed/cache-memory-estimation.json';
import ig_5 from './topics/instagram-newsfeed/network-and-bandwidth-estimation.json';
import ig_6 from './topics/instagram-newsfeed/api-design.json';
import ig_7 from './topics/instagram-newsfeed/high-level-design.json';
import ig_8 from './topics/instagram-newsfeed/high-level-design-follow-user.json';
import ig_9 from './topics/instagram-newsfeed/high-level-design-create-text-post.json';
import ig_10 from './topics/instagram-newsfeed/the-newsfeed-generation-problem.json';
import ig_11 from './topics/instagram-newsfeed/optimized-newsfeed-fan-out-on-write.json';
import ig_12 from './topics/instagram-newsfeed/fan-out-on-write-vs-fan-out-on-read.json';
import ig_13 from './topics/instagram-newsfeed/high-level-design-read-newsfeed.json';
import ig_14 from './topics/instagram-newsfeed/cdn-delivering-images-and-videos.json';
import ig_15 from './topics/instagram-newsfeed/high-level-design-create-image-or-video-post.json';
import ig_16 from './topics/instagram-newsfeed/high-level-design-comment-on-a-post.json';
import ig_17 from './topics/instagram-newsfeed/high-level-design-like-a-post.json';
import ig_18 from './topics/instagram-newsfeed/database-selection.json';
import ig_19 from './topics/instagram-newsfeed/data-modeling.json';
import ig_20 from './topics/instagram-newsfeed/media-processing.json';
import ig_21 from './topics/instagram-newsfeed/pre-signed-urls.json';
import ig_22 from './topics/instagram-newsfeed/important-bottlenecks.json';
import ig_23 from './topics/instagram-newsfeed/complete-instagram-newsfeed-architecture.json';
import ig_24 from './topics/instagram-newsfeed/final-system-design-summary.json';
import ig_25 from './topics/instagram-newsfeed/final-takeaway.json';
import { notificationTopics } from '../notification-system/notification-registry';
import type {
  VisualTopic,
  RawVisualTopic
} from './visual-reference.types';

import { normalizeTopic } from './utils/normalize-topic';
const rawTopics = {
  ...sixDesignTopics,
  ...systemDesignTopics,
  'step-5': step_5,
  'step-4': step_4,
  'step-3': step_3,
  'step-2': step_2,
  'step-1': step_1,
  'step-0': step_0,
  'concept-0': concept_0,
  'concept-1': concept_1,
  'concept-2': concept_2,
  'concept-3': concept_3,
  'concept-4': concept_4,
  'concept-5': concept_5,
  'concept-6': concept_6,
  'concept-7': concept_7,
  'concept-8': concept_8,
  'concept-9': concept_9,
  'concept-10': concept_10,
  'concept-11': concept_11,
  'concept-12': concept_12,
  'concept-13': concept_13,
  'concept-14': concept_14,
  'concept-15': concept_15,
  'concept-16': concept_16,
  'concept-17': concept_17,
  'concept-18': concept_18,
  'concept-19': concept_19,
  'concept-20': concept_20,
  'concept-21': concept_21,
  'concept-22': concept_22,
  'concept-23': concept_23,
  'concept-24': concept_24,
  'concept-25': concept_25,
  'concept-26': concept_26,
  'concept-27': concept_27,
  'concept-28': concept_28,
  'concept-29': concept_29,
  'concept-30': concept_30,
  'concept-31': concept_31,
  'concept-32': concept_32,
  'concept-33': concept_33,
  'concept-34': concept_34,
  'concept-35': concept_35,
  'concept-36': concept_36,
  'concept-37': concept_37,
  'concept-38': concept_38,
  'concept-39': concept_39,
  'concept-40': concept_40,
  'concept-41': concept_41,
  'concept-42': concept_42,
  'concept-43': concept_43,
  'concept-44': concept_44,
  'concept-45': concept_45,
  'concept-46': concept_46,
  'concept-47': concept_47,
  'concept-48': concept_48,
  'concept-49': concept_49,
  'concept-50': concept_50,
  'concept-51': concept_51,
  'concept-52': concept_52,
  'concept-53': concept_53,
  'concept-54': concept_54,
  'concept-55': concept_55,
  'concept-56': concept_56,
  'concept-57': concept_57,
  'concept-58': concept_58,
  'concept-59': concept_59,
  'concept-60': concept_60,
  'concept-61': concept_61,
  'concept-62': concept_62,
  'concept-63': concept_63,
  'concept-64': concept_64,
  'concept-65': concept_65,
  'concept-66': concept_66,
  'concept-67': concept_67,
  'concept-68': concept_68,
  'concept-69': concept_69,
  'concept-70': concept_70,
  'concept-71': concept_71,
  'concept-72': concept_72,
  'concept-73': concept_73,
  'concept-74': concept_74,
  'concept-75': concept_75,
  'concept-76': concept_76,
  'concept-77': concept_77,
  'concept-78': concept_78,
  'concept-79': concept_79,
  'concept-80': concept_80,
  'concept-81': concept_81,
  'concept-82': concept_82,
  'concept-83': concept_83,
  'concept-84': concept_84,
  'concept-85': concept_85,
  'ig-0': ig_0,
  'ig-1': ig_1,
  'ig-2': ig_2,
  'ig-3': ig_3,
  'ig-4': ig_4,
  'ig-5': ig_5,
  'ig-6': ig_6,
  'ig-7': ig_7,
  'ig-8': ig_8,
  'ig-9': ig_9,
  'ig-10': ig_10,
  'ig-11': ig_11,
  'ig-12': ig_12,
  'ig-13': ig_13,
  'ig-14': ig_14,
  'ig-15': ig_15,
  'ig-16': ig_16,
  'ig-17': ig_17,
  'ig-18': ig_18,
  'ig-19': ig_19,
  'ig-20': ig_20,
  'ig-21': ig_21,
  'ig-22': ig_22,
  'ig-23': ig_23,
  'ig-24': ig_24,
  'ig-25': ig_25,
    ...notificationTopics,
};
export const topics: Record<string, VisualTopic> =
  Object.fromEntries(
    Object.entries(rawTopics).map(([id, topic]) => [
      id,
      normalizeTopic(topic as unknown as RawVisualTopic)
    ])
  );