export const tools = [
  {
    "key": "idea_validation_score",
    "name": "Idea validation score",
    "description": "Score an idea across problem severity, market size, differentiation, willingness to pay, and competition.",
    "fields": [
      {
        "key": "problemSeverity",
        "label": "Problem severity (1–5)",
        "type": "number",
        "default": 4
      },
      {
        "key": "marketSize",
        "label": "Market size (1–5)",
        "type": "number",
        "default": 4
      },
      {
        "key": "differentiation",
        "label": "Differentiation (1–5)",
        "type": "number",
        "default": 3
      },
      {
        "key": "willingnessToPay",
        "label": "Willingness to pay (1–5)",
        "type": "number",
        "default": 4
      },
      {
        "key": "competition",
        "label": "Competition intensity (1–5)",
        "type": "number",
        "default": 3
      }
    ]
  }
] as const;
