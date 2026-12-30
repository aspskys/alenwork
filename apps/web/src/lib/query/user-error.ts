import { errorText } from "@rakazo/i18n/user-error";

export { errorCode } from "@rakazo/core";
export {
  authErrorText,
  credentialIssueText,
  errorText,
  voiceAccountErrorText,
} from "@rakazo/i18n/user-error";

/** Turns a failure into the copy one surface shows. */
export function errorDetails(error: unknown, fallback?: string) {
  return { message: errorText(error, fallback) };
}

export type ErrorDetails = ReturnType<typeof errorDetails>;
