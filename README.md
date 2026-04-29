# Crypto Market Viewer

Crypto Market Viewer is a frontend application simulating crypto limit orders with historical price visualization.

Focus: deterministic financial event execution under asynchronous, non-streaming market data constraints.

---

# Tech Stack

## React
Component-based architecture for independent yet frequently updating domains (orders, prices, charts, UI).

Why not vanilla JS: manual DOM synchronization is unreliable under high-frequency state updates.

---

## TypeScript
Strict typing for core trading simulation and async logic.

Why not JS: eliminates runtime risks in calculation-heavy flows and prevents invalid data propagation across state and API layers.

---

## Zustand
Lightweight domain-based state management for isolating frequently updated application domains.

Why not Redux: unnecessary boilerplate and indirection for simple domain-driven state.  
Why not Context: causes excessive re-renders under polling-driven updates.

---

## SCSS Modules
Scoped styling per component with predictable CSS isolation and no global style conflicts.

Why not styled-components: avoids runtime style generation and dynamic class computation overhead in a high-frequency update UI.

---

## ECharts
Time-series visualization for historical market data with optimized rendering for large datasets.

Why not custom charts: reduces implementation complexity while preserving performance and accuracy for financial time-series visualization.

---

## React Hot Toast
Transient UI notifications for real-time user feedback.

- order creation
- order execution events

Why not custom system: avoids introducing additional global UI state and lifecycle complexity for transient UI events.

---

# Architecture

## State Separation
State is split into independent domains to avoid coupling and reduce unnecessary re-renders in a high-frequency update system.

---

## Polling Engine
Custom interval-based system that simulates real-time market updates.

- updates only coins with active orders
- pauses when tab is inactive (`document.visibilityState`)
- resumes on focus
- dynamically removes coins without active orders from the polling set

---

## Order Execution Engine
Event-based detection based on price transitions:

```
previousPrice > targetPrice && currentPrice <= targetPrice
```

Ensures single execution per crossing event across discrete polling intervals.

Why not simple comparison: prevents repeated executions when price stays below threshold across multiple polling cycles.

---

# Chart System

Async-safe time-series data layer designed for high-frequency UI updates:

- AbortController cancels stale in-flight requests
- per (coin × timeframe) in-memory caching layer
- “latest request wins” strategy for state consistency

Prevents race conditions caused by rapid timeframe switching and overlapping async requests in UI interactions.

---

# Data Normalization Layer

Cross-API data normalization layer for consistent asset representation across CoinGecko and CoinPaprika.

- symbol-based matching strategy
- in-memory mapping cache for performance optimization
- graceful fallback for unmapped or inconsistent assets

Ensures consistent data contracts between heterogeneous external APIs and internal application state.

---

# Data Flow

End-to-end event-driven pipeline for real-time order simulation:

Polling → Price Fetch → Order Execution Engine → State Mutation → UI Render

---

# Key Challenges

## Order Execution Correctness
Solved using transition-based detection with `previousPrice` tracking across polling cycles to ensure deterministic execution of price crossing events.

---

## Polling Lifecycle Management
Handled:

- tab visibility changes (`document.visibilityState`)
- dynamic tracking of active coins
- prevention of overlapping polling cycles

---

## Async Race Conditions (Charts)
Solved using `AbortController` and strict request invalidation, ensuring stale responses cannot override newer state.

---

# Improvements

- persistent chart caching using sessionStorage or IndexedDB to improve data reuse across sessions
- polling batching optimization to reduce redundant network requests and improve efficiency
- improved form validation UX for stricter financial input constraints and better user feedback
- optional WebSocket simulation layer to emulate real-time market streaming behavior

---

# Summary

The system is designed for deterministic event processing under asynchronous constraints, simulating a simplified financial market environment.

Core guarantees:

- single source of truth for execution logic
- controlled and predictable async flows
- race-condition-safe state updates
- deterministic polling-based data model