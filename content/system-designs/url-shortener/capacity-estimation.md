# Capacity Estimation

## Extended technical reference

With 1M creations/day and 100M redirects/day, 30 days yields 30M mappings and 3B redirects; 365 days yields 365M mappings and 36.5B redirects. 1 KB/mapping gives 365 GB/year logical, 1.095 TB with three copies, excluding indexes. At a 3× peak, redirect demand is 3,472.22/s. A 90% cache hit ratio leaves about 347 peak database lookups/s. If 10M hot entries use 256 B plus 30% overhead, cache needs 3.328 GB per copy. At 512 bytes per redirect, theoretical transfer is 51.2 GB/day (metadata response only, not destination content).
