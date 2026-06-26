import type { AgentTool } from "@mariozechner/pi-agent-core";
import { Type } from "typebox";
import type { Executor } from "../sandbox.js";
declare const readSchema: Type.TObject<{
    label: Type.TString;
    path: Type.TString;
    offset: Type.TOptional<Type.TNumber>;
    limit: Type.TOptional<Type.TNumber>;
}>;
export declare function createReadTool(executor: Executor): AgentTool<typeof readSchema>;
export {};
//# sourceMappingURL=read.d.ts.map