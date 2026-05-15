import { Job } from "bullmq";
export interface IJob {
    name: string;
    payload?: Record<string, number>;
    handle: (job?: Job) => void;
    failed: (job?: Job) => void;
}
//# sourceMappingURL=bullMqJobDefinition.d.ts.map