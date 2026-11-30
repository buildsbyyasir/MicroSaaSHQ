import { resolveAction } from "./workflow";
describe("workflow actions", () => {
  it("maps valid actions to a status", () => { expect(resolveAction(Object.keys({"research": "researching", "validate": "validated", "reject": "rejected", "start_build": "building"})[0])).toBe(Object.values({"research": "researching", "validate": "validated", "reject": "rejected", "start_build": "building"})[0]); });
  it("rejects unsupported actions", () => { expect(() => resolveAction("not-a-real-action")).toThrow("Unsupported workflow action"); });
});
