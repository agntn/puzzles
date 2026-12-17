import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { expect, it } from "vite-plus/test";

it("builds a funded puzzle with an official hint from the records skill", () => {
  const skill = readFileSync("skills/puzzles-records/SKILL.md", "utf8");
  const example = /```ts\r?\n([\s\S]*?)```/u.exec(skill)?.[1];
  const output = execFileSync(process.execPath, ["--input-type=module-typescript"], {
    cwd: "src/collections/bits",
    encoding: "utf8",
    input: `${example}\nconsole.log(JSON.stringify(exampleLevel1));`,
  });
  expect(JSON.parse(output)).toMatchObject({
    address: { kind: "p2pkh", hash160: "0".repeat(40) },
    transactions: [{ tx_type: "funding", amount: 0.5 }],
    hints: [{ kind: "official" }],
  });
});
