type LegalDraftNoticeProps = {
  documentLabel: string;
};

export function LegalDraftNotice({ documentLabel }: LegalDraftNoticeProps) {
  return (
    <aside
      className="border border-foreground/15 bg-surface p-5 text-sm leading-relaxed text-muted"
      role="note"
    >
      <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-foreground">
        Draft — legal review required
      </p>
      <p className="mt-3">
        This {documentLabel} is a working draft for layout and content structure
        only. It must be reviewed and approved by the business owners and
        qualified legal counsel before publication. Do not treat this text as
        final legal advice or as an enforceable policy.
      </p>
    </aside>
  );
}
