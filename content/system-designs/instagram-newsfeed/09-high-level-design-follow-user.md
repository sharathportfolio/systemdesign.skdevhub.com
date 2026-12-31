# 9. High-Level Design — Follow User

## Flow

```text
Client
   |
   | POST /v1/follow
   v
API Gateway
   |
   v
Load Balancer
   |
   v
Follow Service
   |
   v
Follow DB
```

## Steps

1. User clicks Follow.
2. Client sends a POST request.
3. API Gateway receives the request.
4. Request reaches the Follow Service.
5. Follow Service stores the relationship.
6. Client receives confirmation.

### Follow Database

The source design uses a Graph Database.

Example:

```text
User A ---- follows ----> User B

User C ---- follows ----> User B
```

A graph database models users as nodes and follow relationships as edges.

---
