# 24. Complete Instagram Newsfeed Architecture

```text
                        CLIENT
                           |
                           v
                      API GATEWAY
                           |
                           v
                      LOAD BALANCER
                           |
       +-------------------+-------------------+
       |                   |                   |
       v                   v                   v
  POST SERVICE       FOLLOW SERVICE      FEED READER
       |                   |                   |
       v                   v                   v
    POSTS DB            FOLLOW DB          FEED CACHE
       |                   |                   |
       |                   |                   v
       |                   |                FEEDS DB
       |
       v
   MESSAGE QUEUE
       |
       v
  NEWSFEED GENERATOR
       |
       +----------> FOLLOW DB
       |
       +----------> POSTS DB
       |
       v
    FEEDS DB
       |
       v
    FEED CACHE


MEDIA UPLOAD FLOW:

CLIENT
   |
   v
PRE-SIGNED URL SERVICE
   |
   v
OBJECT STORAGE
   |
   v
MEDIA PROCESSING
   |
   v
OBJECT STORAGE
   |
   v
CDN
   |
   v
CLIENT


LIKE / COMMENT FLOW:

CLIENT
   |
   v
LIKE / COMMENT SERVICE
   |
   +----> DATABASE
   |
   +----> CACHE (LIKE COUNTS)
   |
   v
MESSAGE QUEUE
   |
   v
NOTIFICATION SERVICE
   |
   v
POST OWNER
```

---
