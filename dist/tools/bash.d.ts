import type { AgentTool } from "@mariozechner/pi-agent-core";
import { Type } from "typebox";
import type { Executor } from "../sandbox.js";
declare const bashSchema: Type.TObject<{
    label: Type.TString;
    command: Type.TString;
    timeout: Type.TOptional<Type.TNumber>;
}>;
export declare function createBashTool(executor: Executor): AgentTool<typeof bashSchema>;
export {};
//# sourceMappingURL=bash.d.ts.map