# Query correction service

**Search Systems Design · Deep Dive**

Reference: Search Systems Design PDF, pp. 22–25.

## Edit distance

Levenshtein distance counts insertions, deletions and substitutions. Fery→Ferry is one edit.

```text
Fery → Ferry + Fare + Fair
```

## Choose suggestion

Use bounded candidates rather than calculating against the entire dictionary.

```text
Candidate generation → Edit distance → Frequency + Context → Suggestion
```

## Engineering takeaway

Suggest instead of replacing when confidence is low.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
