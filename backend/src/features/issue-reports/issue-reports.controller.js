import { IssueReport } from "./models/IssueReport.model.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

export function createIssueReportController() {
  async function create(req, res) {
    const report = await IssueReport.create({
      ...req.body,
      userId: req.user?.id || null
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Issue report submitted successfully",
      data: { id: report._id }
    });
  }

  return { create };
}

export default createIssueReportController;