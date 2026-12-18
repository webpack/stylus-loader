import assert from "node:assert";
import { describe, it } from "node:test";

import { stripExtendedLengthPrefix } from "../src/utils.js";

describe("stripExtendedLengthPrefix", () => {
  for (const [input, expected] of [
    ["\\\\?\\C:\\project\\a.styl", "C:\\project\\a.styl"],
    ["//?/C:/project/a.styl", "C:/project/a.styl"],
    ["\\\\?\\UNC\\server\\share\\a.styl", "\\\\server\\share\\a.styl"],
    ["//?/UNC/server/share/a.styl", "//server/share/a.styl"],
    ["//?/unc/server/share/a.styl", "//server/share/a.styl"],
    ["C:\\project\\a.styl", "C:\\project\\a.styl"],
    ["\\\\server\\share\\a.styl", "\\\\server\\share\\a.styl"],
    ["/project/a.styl", "/project/a.styl"],
  ]) {
    it(`should map "${input}" to "${expected}"`, () => {
      assert.strictEqual(stripExtendedLengthPrefix(input), expected);
    });
  }
});
