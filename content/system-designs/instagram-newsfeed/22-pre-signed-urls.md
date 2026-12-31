# 22. Pre-Signed URLs

## What Is a Pre-Signed URL?

A pre-signed URL provides temporary permission to perform a specific operation on an object in storage.

Example:

```text
Upload an image to Amazon S3
```

The client can upload directly to storage without sending the full file through the application server.

## Why Use Pre-Signed URLs?

### 1. Reduced Server Load

Application servers do not need to proxy the entire media upload.

### 2. Better Scalability

Object storage handles large file transfers.

### 3. Temporary Access

The URL expires after a configured period.

### 4. Controlled Permissions

The URL can authorize a specific upload operation and object location.

## Example Flow

```text
Client
   |
   | Request Upload URL
   v
Backend
   |
   | Generate Signed URL
   v
Client
   |
   | Upload File
   v
Amazon S3
```

### Security Considerations

- Short expiration times
- Validate file types
- Limit upload sizes
- Authenticate upload requests
- Verify uploaded objects
- Use private storage when appropriate

A pre-signed URL should be treated as a temporary bearer credential.

---
