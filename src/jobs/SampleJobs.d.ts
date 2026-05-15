import { Job } from "bullmq";
import { IJob } from "../types/bullMqJobDefinition";
export default class SampleJob implements IJob {
    name: string;
    payload: Record<string, unknown>;
    constructor(payload: Record<string, unknown>);
    handle: () => void;
    failed: (job?: Job) => void;
}
//# sourceMappingURL=SampleJobs.d.ts.map