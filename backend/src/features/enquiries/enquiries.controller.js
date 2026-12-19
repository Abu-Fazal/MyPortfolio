import { Enquiry } from "./models/Enquiry.model.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

export function createEnquiryController() {
  async function create(req, res) {
    const enquiry = await Enquiry.create(req.body);

    return sendSuccess(res, {
      statusCode: 201,
      message: "Enquiry submitted successfully",
      data: { id: enquiry._id }
    });
  }

  return { create };
}
