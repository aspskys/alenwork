export function AlenWorkLogo({ className }: { className: string }) {
  return (
    <span className={className}>
      <img
        src="/alenwork-logo-light.svg"
        alt="AlenWork"
        width={1780}
        height={360}
        className="h-auto w-full dark:hidden"
      />
      <img
        src="/alenwork-logo-dark.svg"
        alt="AlenWork"
        width={1780}
        height={360}
        className="hidden h-auto w-full dark:block"
      />
    </span>
  );
}
