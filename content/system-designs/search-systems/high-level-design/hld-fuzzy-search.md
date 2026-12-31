# HLD · Fuzzy search

**Search Systems Design · High-Level Design**

Reference: Search Systems Design PDF, pp. 13–15.

## Detect typo

If a token has no or weak matches, generate plausible alternatives.

```text
quantom computing → Tokenizer → Query correction
```

## Candidate search

Edit distance can propose quantum; use corpus frequency and context to rank alternatives.

```text
quantum computing → Inverted index → Candidate posts
```

## Engineering takeaway

Preserve precise IDs and hashtags; avoid correcting every rare term.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
