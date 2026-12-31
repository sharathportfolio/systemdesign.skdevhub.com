# Functional requirements

**Search Systems Design · Requirement Gathering**

Reference: Search Systems Design PDF, pp. 2–4.

## Text discovery

Search keywords, hashtags and usernames; return matching posts latest-first in the source scope.

```text
User → Search query → Matching posts
```

## Typo tolerance

Use fuzzy matching or suggestions without silently overcorrecting exact identifiers.

```text
quantom computing → Query correction → quantum computing → Results
```

## Engineering takeaway

Exclude web crawling and semantic/vector search from initial scope.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
