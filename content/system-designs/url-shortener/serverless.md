# Serverless

## Extended technical reference

Use API Gateway and Lambda for create and redirect operations, DynamoDB conditional PutItem for uniqueness, and asynchronous queue or event stream for click analytics. Use TTL for cleanup, but enforce expiry in the request path because deletion may be delayed. Benchmark cold-start and hot partition behavior. Bound function concurrency so downstream quotas are not exceeded.
