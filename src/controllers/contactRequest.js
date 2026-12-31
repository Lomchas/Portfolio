/** Only submit the fields required by the existing backend. Never log request,
 * response or error objects; Axios errors may contain the complete payload. */
export async function submitContact(form, client) {
  const payload = { name: form.name, email: form.email, message: form.message };
  try {
    await client.post("sendEmail", payload);
    return true;
  } catch {
    return false;
  }
}
