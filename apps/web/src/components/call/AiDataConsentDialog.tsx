import { Trans, useLingui } from "@lingui/react/macro";
import { pageRevisionDataDisclosure } from "@rakazo/i18n/page-review";
import { liveBackupDisclosure } from "@rakazo/i18n/voice";
import type { VoiceConsentRequest } from "../../lib/calls/voice-consent";
import { ConfirmDialog } from "../ConfirmDialog";

export function AiDataConsentDialog({
  request,
  onClose,
}: {
  request: VoiceConsentRequest;
  onClose: () => void;
}) {
  const { t } = useLingui();
  const name = request.recipient.name;
  // Only a URL this deployment serves; the app ships no privacy page of its own.
  const privacy = request.recipient.privacyUrl ?? request.privacyUrl ?? null;
  return (
    <ConfirmDialog
      title={
        request.recipient.use === "model"
          ? t`Share data with ${name}?`
          : t`Share voice data with ${name}?`
      }
      description={
        <>
          {request.recipient.detail ? (
            <span className="mb-2 block break-words">{request.recipient.detail}</span>
          ) : null}
          {request.recipient.use === "model" ? (
            pageRevisionDataDisclosure()
          ) : request.recipient.optional ? (
            liveBackupDisclosure()
          ) : (
            <Trans>
              Your recordings are sent for transcription, and text you play is sent to generate
              speech.
            </Trans>
          )}
        </>
      }
      confirmLabel={t`Allow`}
      variant="default"
      onConfirm={() => request.finish(true)}
      onCancel={onClose}
    >
      {privacy ? (
        <a
          className="text-body text-muted-foreground underline underline-offset-4"
          href={privacy}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Trans>Privacy policy</Trans>
        </a>
      ) : null}
    </ConfirmDialog>
  );
}
