# MicroSaaSHQ domain tool

Idea validation score: Score an idea across problem severity, market size, differentiation, willingness to pay, and competition.

Endpoint: `POST /api/tools/execute` with `{"tool": "idea_validation_score", "input": {"problemSeverity": 4, "marketSize": 4, "differentiation": 3, "willingnessToPay": 4, "competition": 3}}`. Authenticated workspace token required.
