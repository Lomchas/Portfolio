import axiosInstance from "../plugins/axios.js";
import { submitContact } from "./contactRequest.js";

// UI notification is separate from transport so dialog-loading failures never
// turn a successful POST into a retryable failure.
export async function postSendEmail(form) {
  return submitContact(form, axiosInstance);
}
