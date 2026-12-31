# 8. Step 4 — High-Level Design

## Main Architecture Components

| Component | Responsibility |
|---|---|
| API Gateway | Routes incoming requests |
| Load Balancer | Distributes traffic |
| Post Writer Service | Creates posts |
| Posts DB | Stores post metadata |
| Follow Service | Manages relationships |
| Follow DB | Stores follower relationships |
| Message Queue | Transfers asynchronous events |
| Newsfeed Generator | Builds follower feeds |
| Feeds DB | Stores generated feed entries |
| Feed Cache | Provides fast feed access |
| Newsfeed Reader | Retrieves user feeds |
| Object Storage | Stores images and videos |
| CDN | Delivers media efficiently |
| Notification Service | Sends notifications |

---
