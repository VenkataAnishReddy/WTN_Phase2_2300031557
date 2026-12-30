# Screenshots Checklist — Day 11: Circuit Breaker using Resilience4J
1. `01_cb_closed_state.png` — `/actuator/circuitbreakers` showing `CLOSED`.
2. `02_fallback_response.png` — Fallback JSON response when Course Service is stopped.
3. `03_cb_open_state.png` — State transitioning to `OPEN`.
4. `04_cb_half_open_state.png` — State transitioning to `HALF_OPEN` after 15s.