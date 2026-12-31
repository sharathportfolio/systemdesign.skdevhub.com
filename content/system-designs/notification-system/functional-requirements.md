# 03. Functional requirements

Define the supported operations before choosing components.

**Reference:** pp. 4–5.

## Required

Send SMS, email and app notifications; validate users and content; prioritize important messages; enforce frequency limits; respect preferences.

## Scope decision (extension)

Status tracking and provider callbacks are proposed additions. In-app history and campaign management can remain out of scope.

## Visual scenes

### Core features

Accept and process client requests.

```text
Client > Notification API > Validation + Priority + Rate limit + Preferences
```

### Channels

Deliver through the requested eligible channel.

```text
Eligible notification > Channel routing > SMS + Email + Push
```

