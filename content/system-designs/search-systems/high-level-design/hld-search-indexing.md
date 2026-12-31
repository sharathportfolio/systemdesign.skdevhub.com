# HLD · Search indexing

**Search Systems Design · High-Level Design**

Reference: Search Systems Design PDF, pp. 11–13.

## Build index

Store each normalized term with postings of matching document IDs.

```text
Post event → Tokenizer → Inverted index
```

## Query intersection

Example: quantum=[1001,1002,1003,1005], computing=[1002,1003,1005]; intersection=[1002,1003,1005].

```text
quantum + computing → Posting lists → Intersection → Document fetch
```

## Engineering takeaway

Include positions for phrase search, use bounded postings and efficient intersections.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
