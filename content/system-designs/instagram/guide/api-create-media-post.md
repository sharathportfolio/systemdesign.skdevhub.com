# API create media post

Instagram Newsfeed

## Design

Upload directly to storage and submit object references after validation.

## Flow

```text
Client > Upload URL > Object storage; Client > POST /v1/posts > Post service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 9-10.
