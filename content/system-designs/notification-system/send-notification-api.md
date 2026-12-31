# 10. Send Notification API

Specify a versioned REST contract.

**Reference:** pp. 10–11.

## Source request

POST /v1/notifications with userId, from, message, type, priority and timestamp.

## Proposed response

202 Accepted with notificationId and status. Authenticate client, authorize sender and use an idempotency key. Optional status endpoint.

## Visual scenes

### Request

Submit a notification for asynchronous processing.

```text
Client > POST /v1/notifications > Notification API
```

### Accepted

Return acceptance only after durable recording (extension).

```text
Client > API > Durable request record > 202 Accepted
```

