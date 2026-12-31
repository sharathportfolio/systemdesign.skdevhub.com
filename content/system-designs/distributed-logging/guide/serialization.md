# Serialization

Distributed Logging System

## Design

Protobuf or Avro can reduce wire size. Evolve schemas compatibly and benchmark against JSON.

## Flow

```text
Log record > Schema encoder > Kafka > Schema decoder
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 12.
