import { Job } from "bullmq";
import { IJob } from "../types/bullMqJobDefinition";
export default class SampleJob {
    name;
    payload;
    constructor(payload) {
        this.payload = payload;
        this.name = this.constructor.name;
    }
    handle = () => {
        console.log("Handler of the job is called");
    };
    failed = (job) => {
        console.log("Job failed");
        if (job) {
            console.log(job);
        }
    };
}
//# sourceMappingURL=SampleJobs.js.map