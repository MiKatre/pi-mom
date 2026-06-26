import type { AgentTool } from "@mariozechner/pi-agent-core";
import { Type } from "typebox";
export declare function setUploadFunction(fn: (filePath: string, title?: string) => Promise<void>): void;
declare const attachSchema: Type.TObject<{
    label: Type.TString;
    path: Type.TString;
    title: Type.TOptional<Type.TString>;
}>;
export declare const attachTool: AgentTool<typeof attachSchema>;
export {};
//# sourceMappingURL=attach.d.ts.map