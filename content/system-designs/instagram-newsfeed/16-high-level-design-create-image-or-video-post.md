# 16. High-Level Design — Create Image or Video Post

Uploading large media files through application servers can consume significant bandwidth and resources.

The source design uses **Pre-Signed URLs**.

## Architecture

```text
Client
   |
   | Request Upload URL
   v
API Gateway
   |
   v
Pre-Signed URL Service
   |
   v
Return Temporary Upload URL
   |
   v
Client Uploads Media
   |
   v
Object Storage
   |
   v
Client Creates Post
   |
   v
Post Writer Service
   |
   v
Posts DB
   |
   v
Message Queue
   |
   v
Newsfeed Generator
```

## Step-by-Step Flow

### Step 1: Request Upload URL

Client requests a pre-signed URL.

### Step 2: Generate URL

Pre-Signed URL Service generates a temporary authorized upload URL.

### Step 3: Upload Media

Client uploads the image or video directly to Object Storage.

### Step 4: Get Media Reference

Client obtains the uploaded object's identifier or URL.

### Step 5: Create Post

Client sends the media reference to Post Writer Service.

### Step 6: Save Metadata

Post Writer Service saves the post metadata in Posts DB.

### Step 7: Publish Event

A post-created event is sent to Message Queue.

### Step 8: Generate Feeds

Newsfeed Generator updates followers' feeds.

---
