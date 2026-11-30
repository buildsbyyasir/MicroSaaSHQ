import { runDomainTool } from "./tools.logic";

describe("MicroSaaSHQ business logic", () => {
  it("returns a valid result for the demo input", () => {
    const result = runDomainTool("idea_validation_score", {problemSeverity:5,marketSize:5,differentiation:5,willingnessToPay:5,competition:1});
    expect(result).toBeDefined();
  });

  it("rejects invalid input", () => {
    expect(runDomainTool("idea_validation_score",{problemSeverity:6,marketSize:5,differentiation:5,willingnessToPay:5,competition:1})).toThrow();
  });

  it("rejects unknown tool keys", () => {
    expect(() => runDomainTool("unknown_tool", {})).toThrow("Unknown tool.");
  });
});
