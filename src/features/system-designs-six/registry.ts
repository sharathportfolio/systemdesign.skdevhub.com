import type {Scene,VisualTopic} from '../visual-reference/visual-reference.types';
import distributed_logging_0 from './distributed-logging/topics/functional-requirements.json';
import distributed_logging_1 from './distributed-logging/topics/non-functional-requirements.json';
import distributed_logging_2 from './distributed-logging/topics/correlation-ids.json';
import distributed_logging_3 from './distributed-logging/topics/log-collection.json';
import distributed_logging_4 from './distributed-logging/topics/kafka-buffering.json';
import distributed_logging_5 from './distributed-logging/topics/stream-processing.json';
import distributed_logging_6 from './distributed-logging/topics/window-aggregation.json';
import distributed_logging_7 from './distributed-logging/topics/search-storage.json';
import distributed_logging_8 from './distributed-logging/topics/dashboards-and-alerts.json';
import distributed_logging_9 from './distributed-logging/topics/final-architecture.json';
import distributed_logging_10 from './distributed-logging/topics/serialization.json';
import distributed_logging_11 from './distributed-logging/topics/flink-processing.json';
import distributed_logging_12 from './distributed-logging/topics/capacity-and-recovery.json';
import rate_limiter_0 from './rate-limiter/topics/rate-limiter-introduction.json';
import rate_limiter_1 from './rate-limiter/topics/why-rate-limiting.json';
import rate_limiter_2 from './rate-limiter/topics/functional-requirements.json';
import rate_limiter_3 from './rate-limiter/topics/non-functional-requirements.json';
import rate_limiter_4 from './rate-limiter/topics/dau-and-throughput.json';
import rate_limiter_5 from './rate-limiter/topics/storage-and-memory.json';
import rate_limiter_6 from './rate-limiter/topics/network-and-bandwidth.json';
import rate_limiter_7 from './rate-limiter/topics/limiter-placement.json';
import rate_limiter_8 from './rate-limiter/topics/basic-flow.json';
import rate_limiter_9 from './rate-limiter/topics/counter-storage.json';
import rate_limiter_10 from './rate-limiter/topics/policy-storage.json';
import rate_limiter_11 from './rate-limiter/topics/token-bucket.json';
import rate_limiter_12 from './rate-limiter/topics/leaky-bucket.json';
import rate_limiter_13 from './rate-limiter/topics/fixed-window-counter.json';
import rate_limiter_14 from './rate-limiter/topics/sliding-window-log.json';
import rate_limiter_15 from './rate-limiter/topics/sliding-window-counter.json';
import rate_limiter_16 from './rate-limiter/topics/race-conditions.json';
import rate_limiter_17 from './rate-limiter/topics/validation-and-trade-offs.json';
import url_shortener_0 from './url-shortener/topics/what-is-a-url-shortener.json';
import url_shortener_1 from './url-shortener/topics/why-shorten-urls.json';
import url_shortener_2 from './url-shortener/topics/functional-requirements.json';
import url_shortener_3 from './url-shortener/topics/non-functional-requirements.json';
import url_shortener_4 from './url-shortener/topics/dau-and-throughput.json';
import url_shortener_5 from './url-shortener/topics/storage.json';
import url_shortener_6 from './url-shortener/topics/memory-and-bandwidth.json';
import url_shortener_7 from './url-shortener/topics/api-create-url.json';
import url_shortener_8 from './url-shortener/topics/api-resolve-url.json';
import url_shortener_9 from './url-shortener/topics/generate-short-url.json';
import url_shortener_10 from './url-shortener/topics/collision-problem.json';
import url_shortener_11 from './url-shortener/topics/random-generation.json';
import url_shortener_12 from './url-shortener/topics/check-and-retry.json';
import url_shortener_13 from './url-shortener/topics/counter-allocation.json';
import url_shortener_14 from './url-shortener/topics/base62-encoding.json';
import url_shortener_15 from './url-shortener/topics/final-create-design.json';
import url_shortener_16 from './url-shortener/topics/redirect-path.json';
import url_shortener_17 from './url-shortener/topics/database-selection.json';
import url_shortener_18 from './url-shortener/topics/data-modeling.json';
import url_shortener_19 from './url-shortener/topics/validation-and-trade-offs.json';
import instagram_0 from './instagram/topics/functional-requirements.json';
import instagram_1 from './instagram/topics/non-functional-requirements.json';
import instagram_2 from './instagram/topics/dau-and-throughput.json';
import instagram_3 from './instagram/topics/storage.json';
import instagram_4 from './instagram/topics/cache-memory.json';
import instagram_5 from './instagram/topics/network-bandwidth.json';
import instagram_6 from './instagram/topics/api-create-text-post.json';
import instagram_7 from './instagram/topics/api-create-media-post.json';
import instagram_8 from './instagram/topics/api-like-and-comment.json';
import instagram_9 from './instagram/topics/api-follow-and-unfollow.json';
import instagram_10 from './instagram/topics/api-read-feed.json';
import instagram_11 from './instagram/topics/hld-follow-relationships.json';
import instagram_12 from './instagram/topics/hld-create-text-post.json';
import instagram_13 from './instagram/topics/hld-fan-out-on-write.json';
import instagram_14 from './instagram/topics/hld-media-upload.json';
import instagram_15 from './instagram/topics/hld-read-newsfeed.json';
import instagram_16 from './instagram/topics/hld-comments.json';
import instagram_17 from './instagram/topics/hld-likes.json';
import instagram_18 from './instagram/topics/database-selection.json';
import instagram_19 from './instagram/topics/data-modeling.json';
import instagram_20 from './instagram/topics/media-processing.json';
import instagram_21 from './instagram/topics/pre-signed-urls.json';
import instagram_22 from './instagram/topics/validation-and-trade-offs.json';
import notification_0 from './notification/topics/what-is-a-notification-system.json';
import notification_1 from './notification/topics/why-notifications.json';
import notification_2 from './notification/topics/functional-requirements.json';
import notification_3 from './notification/topics/non-functional-requirements.json';
import notification_4 from './notification/topics/dau-and-mau.json';
import notification_5 from './notification/topics/throughput.json';
import notification_6 from './notification/topics/storage.json';
import notification_7 from './notification/topics/memory.json';
import notification_8 from './notification/topics/network-bandwidth.json';
import notification_9 from './notification/topics/send-notification-api.json';
import notification_10 from './notification/topics/basic-flow.json';
import notification_11 from './notification/topics/basic-design-problems.json';
import notification_12 from './notification/topics/validation-and-priority.json';
import notification_13 from './notification/topics/rate-limiting.json';
import notification_14 from './notification/topics/user-preferences.json';
import notification_15 from './notification/topics/channel-delivery.json';
import notification_16 from './notification/topics/reorganizing-services.json';
import notification_17 from './notification/topics/decoupling-and-optimization.json';
import notification_18 from './notification/topics/database-selection.json';
import notification_19 from './notification/topics/data-modeling.json';
import notification_20 from './notification/topics/complete-notification-flow.json';
import notification_21 from './notification/topics/validation-and-trade-offs.json';
import youtube_0 from './youtube/topics/functional-requirements.json';
import youtube_1 from './youtube/topics/non-functional-requirements.json';
import youtube_2 from './youtube/topics/dau-and-mau.json';
import youtube_3 from './youtube/topics/throughput.json';
import youtube_4 from './youtube/topics/storage.json';
import youtube_5 from './youtube/topics/memory.json';
import youtube_6 from './youtube/topics/network-bandwidth.json';
import youtube_7 from './youtube/topics/api-upload.json';
import youtube_8 from './youtube/topics/api-stream.json';
import youtube_9 from './youtube/topics/hld-upload.json';
import youtube_10 from './youtube/topics/hld-upload-processing.json';
import youtube_11 from './youtube/topics/hld-streaming.json';
import youtube_12 from './youtube/topics/processor-workflow.json';
import youtube_13 from './youtube/topics/database-selection.json';
import youtube_14 from './youtube/topics/data-modeling.json';
import youtube_15 from './youtube/topics/hls-encoding.json';
import youtube_16 from './youtube/topics/validation-and-trade-offs.json';
type Raw = {id:string;routeId:string;title:string;group:string;subtitle:string;scenes:{step:string;phase:string;title:string;explanation:string;keyIdea:string;takeaways:string[];flow:string}[]};
function normalize(t:Raw):VisualTopic {
 return {...t,id:'generic',scenes:t.scenes.map(s=>[s.step,s.phase,s.title,s.explanation,s.keyIdea,s.takeaways,s.flow] as unknown as Scene)};
}
export const sixDesignTopics:Record<string,VisualTopic> = {
  'sd6-distributed-logging-0': normalize(distributed_logging_0),
  'sd6-distributed-logging-1': normalize(distributed_logging_1),
  'sd6-distributed-logging-2': normalize(distributed_logging_2),
  'sd6-distributed-logging-3': normalize(distributed_logging_3),
  'sd6-distributed-logging-4': normalize(distributed_logging_4),
  'sd6-distributed-logging-5': normalize(distributed_logging_5),
  'sd6-distributed-logging-6': normalize(distributed_logging_6),
  'sd6-distributed-logging-7': normalize(distributed_logging_7),
  'sd6-distributed-logging-8': normalize(distributed_logging_8),
  'sd6-distributed-logging-9': normalize(distributed_logging_9),
  'sd6-distributed-logging-10': normalize(distributed_logging_10),
  'sd6-distributed-logging-11': normalize(distributed_logging_11),
  'sd6-distributed-logging-12': normalize(distributed_logging_12),
  'sd6-rate-limiter-0': normalize(rate_limiter_0),
  'sd6-rate-limiter-1': normalize(rate_limiter_1),
  'sd6-rate-limiter-2': normalize(rate_limiter_2),
  'sd6-rate-limiter-3': normalize(rate_limiter_3),
  'sd6-rate-limiter-4': normalize(rate_limiter_4),
  'sd6-rate-limiter-5': normalize(rate_limiter_5),
  'sd6-rate-limiter-6': normalize(rate_limiter_6),
  'sd6-rate-limiter-7': normalize(rate_limiter_7),
  'sd6-rate-limiter-8': normalize(rate_limiter_8),
  'sd6-rate-limiter-9': normalize(rate_limiter_9),
  'sd6-rate-limiter-10': normalize(rate_limiter_10),
  'sd6-rate-limiter-11': normalize(rate_limiter_11),
  'sd6-rate-limiter-12': normalize(rate_limiter_12),
  'sd6-rate-limiter-13': normalize(rate_limiter_13),
  'sd6-rate-limiter-14': normalize(rate_limiter_14),
  'sd6-rate-limiter-15': normalize(rate_limiter_15),
  'sd6-rate-limiter-16': normalize(rate_limiter_16),
  'sd6-rate-limiter-17': normalize(rate_limiter_17),
  'sd6-url-shortener-0': normalize(url_shortener_0),
  'sd6-url-shortener-1': normalize(url_shortener_1),
  'sd6-url-shortener-2': normalize(url_shortener_2),
  'sd6-url-shortener-3': normalize(url_shortener_3),
  'sd6-url-shortener-4': normalize(url_shortener_4),
  'sd6-url-shortener-5': normalize(url_shortener_5),
  'sd6-url-shortener-6': normalize(url_shortener_6),
  'sd6-url-shortener-7': normalize(url_shortener_7),
  'sd6-url-shortener-8': normalize(url_shortener_8),
  'sd6-url-shortener-9': normalize(url_shortener_9),
  'sd6-url-shortener-10': normalize(url_shortener_10),
  'sd6-url-shortener-11': normalize(url_shortener_11),
  'sd6-url-shortener-12': normalize(url_shortener_12),
  'sd6-url-shortener-13': normalize(url_shortener_13),
  'sd6-url-shortener-14': normalize(url_shortener_14),
  'sd6-url-shortener-15': normalize(url_shortener_15),
  'sd6-url-shortener-16': normalize(url_shortener_16),
  'sd6-url-shortener-17': normalize(url_shortener_17),
  'sd6-url-shortener-18': normalize(url_shortener_18),
  'sd6-url-shortener-19': normalize(url_shortener_19),
  'sd6-instagram-0': normalize(instagram_0),
  'sd6-instagram-1': normalize(instagram_1),
  'sd6-instagram-2': normalize(instagram_2),
  'sd6-instagram-3': normalize(instagram_3),
  'sd6-instagram-4': normalize(instagram_4),
  'sd6-instagram-5': normalize(instagram_5),
  'sd6-instagram-6': normalize(instagram_6),
  'sd6-instagram-7': normalize(instagram_7),
  'sd6-instagram-8': normalize(instagram_8),
  'sd6-instagram-9': normalize(instagram_9),
  'sd6-instagram-10': normalize(instagram_10),
  'sd6-instagram-11': normalize(instagram_11),
  'sd6-instagram-12': normalize(instagram_12),
  'sd6-instagram-13': normalize(instagram_13),
  'sd6-instagram-14': normalize(instagram_14),
  'sd6-instagram-15': normalize(instagram_15),
  'sd6-instagram-16': normalize(instagram_16),
  'sd6-instagram-17': normalize(instagram_17),
  'sd6-instagram-18': normalize(instagram_18),
  'sd6-instagram-19': normalize(instagram_19),
  'sd6-instagram-20': normalize(instagram_20),
  'sd6-instagram-21': normalize(instagram_21),
  'sd6-instagram-22': normalize(instagram_22),
  'sd6-notification-0': normalize(notification_0),
  'sd6-notification-1': normalize(notification_1),
  'sd6-notification-2': normalize(notification_2),
  'sd6-notification-3': normalize(notification_3),
  'sd6-notification-4': normalize(notification_4),
  'sd6-notification-5': normalize(notification_5),
  'sd6-notification-6': normalize(notification_6),
  'sd6-notification-7': normalize(notification_7),
  'sd6-notification-8': normalize(notification_8),
  'sd6-notification-9': normalize(notification_9),
  'sd6-notification-10': normalize(notification_10),
  'sd6-notification-11': normalize(notification_11),
  'sd6-notification-12': normalize(notification_12),
  'sd6-notification-13': normalize(notification_13),
  'sd6-notification-14': normalize(notification_14),
  'sd6-notification-15': normalize(notification_15),
  'sd6-notification-16': normalize(notification_16),
  'sd6-notification-17': normalize(notification_17),
  'sd6-notification-18': normalize(notification_18),
  'sd6-notification-19': normalize(notification_19),
  'sd6-notification-20': normalize(notification_20),
  'sd6-notification-21': normalize(notification_21),
  'sd6-youtube-0': normalize(youtube_0),
  'sd6-youtube-1': normalize(youtube_1),
  'sd6-youtube-2': normalize(youtube_2),
  'sd6-youtube-3': normalize(youtube_3),
  'sd6-youtube-4': normalize(youtube_4),
  'sd6-youtube-5': normalize(youtube_5),
  'sd6-youtube-6': normalize(youtube_6),
  'sd6-youtube-7': normalize(youtube_7),
  'sd6-youtube-8': normalize(youtube_8),
  'sd6-youtube-9': normalize(youtube_9),
  'sd6-youtube-10': normalize(youtube_10),
  'sd6-youtube-11': normalize(youtube_11),
  'sd6-youtube-12': normalize(youtube_12),
  'sd6-youtube-13': normalize(youtube_13),
  'sd6-youtube-14': normalize(youtube_14),
  'sd6-youtube-15': normalize(youtube_15),
  'sd6-youtube-16': normalize(youtube_16),
};
