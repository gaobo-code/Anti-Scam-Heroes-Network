import "server-only";

import { sql } from "drizzle-orm";
import { getDatabase } from "./db";
import { publicSubmissionRateLimits } from "./public-submission-rate-limit-schema.mts";

const memorialOfferingHourlyLimit = 10;
const sentencingProposalCommentHourlyLimit = 15;
const huijianCommentHourlyLimit = 10;

const hourlyLimits = {
  "memorial-offering": memorialOfferingHourlyLimit,
  "sentencing-proposal-comment": sentencingProposalCommentHourlyLimit,
  "huijian-comment": huijianCommentHourlyLimit,
};
const recentRequestCutoff = sql`statement_timestamp() - interval '1 hour'`;

type PublicSubmissionEndpoint = keyof typeof hourlyLimits;

export const commentRateLimitMessage = "评论发布次数已达每小时上限，请稍后再试。";

export async function allowPublicSubmission(endpoint: PublicSubmissionEndpoint) {
  // The upsert locks the endpoint row so concurrent requests share the same limit.
  const result = await getDatabase().execute(sql`
    INSERT INTO ${publicSubmissionRateLimits} ("endpoint", "request_times")
    VALUES (${endpoint}, ARRAY[statement_timestamp()])
    ON CONFLICT ("endpoint") DO UPDATE
    SET "request_times" = ARRAY(
      SELECT request_time
      FROM unnest(${publicSubmissionRateLimits.requestTimes}) AS recent(request_time)
      WHERE request_time > ${recentRequestCutoff}
    ) || EXCLUDED."request_times"
    WHERE (
      SELECT count(*)
      FROM unnest(${publicSubmissionRateLimits.requestTimes}) AS recent(request_time)
      WHERE request_time > ${recentRequestCutoff}
    ) < ${hourlyLimits[endpoint]}
    RETURNING "endpoint"
  `);

  return result.rows.length > 0;
}
