# HLD · Ranking

**Search Systems Design · High-Level Design**

Reference: Search Systems Design PDF, pp. 15–17.

## Candidate fetch

Retrieve matching documents before ranking.

```text
Query → Inverted index → Candidate documents
```

## Order results

Source requirement is newest-first. A relevance mode may use textual score (e.g. BM25) plus recency.

```text
Candidate documents → Ranking service → Top K → User
```

## Engineering takeaway

Use a stable tie-breaker and avoid sorting the entire corpus.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
