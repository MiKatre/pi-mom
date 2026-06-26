import type { AgentTool } from "@mariozechner/pi-agent-core";
import { Type } from "typebox";
import type { Executor } from "../sandbox.js";
declare const writeSchema: Type.TObject<{
    label: Type.TString;
    path: Type.TString;
    content: Type.TString;
}>;
export declare function createWriteTool(executor: Executor): AgentTool<typeof writeSchema>;
export {};
//# sourceMappingURL=write.d.ts.map