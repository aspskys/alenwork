import { meetingSetup } from "@rakazo/i18n/meeting";
import { SectionHeading } from "@rakazo/ui-web";

export function MeetingSetup({ reason }: { reason: Parameters<typeof meetingSetup>[0] }) {
  const { title, description } = meetingSetup(reason);
  return (
    <section className="space-y-1 not-first:border-t not-first:pt-4">
      <SectionHeading variant="title">{title}</SectionHeading>
      <p className="text-body-sm text-muted-foreground">{description}</p>
    </section>
  );
}
