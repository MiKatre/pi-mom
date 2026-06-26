import type { AgentTool } from "@mariozechner/pi-agent-core";
import { Type } from "typebox";
import type { Executor } from "../sandbox.js";
declare const editSchema: Type.TObject<{
    label: Type.TString;
    path: Type.TString;
    oldText: Type.TString;
    newText: Type.TString;
}>;
export declare function createEditTool(executor: Executor): AgentTool<typeof editSchema>;
export {};
//# sourceMappingURL=edit.d.ts.map