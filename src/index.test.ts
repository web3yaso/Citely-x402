import { expect, it } from "vitest";
import { CITELY_X402_VERSION } from "./index";

it("exports a version", () => {
  expect(CITELY_X402_VERSION).toBe("0.1.0");
});
