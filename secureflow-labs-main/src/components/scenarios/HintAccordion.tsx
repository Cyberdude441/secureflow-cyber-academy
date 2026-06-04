import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function HintAccordion({ hints }: { hints: string[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-2">
      {hints.map((h, i) => (
        <AccordionItem
          key={i}
          value={`h${i}`}
          className="rounded-lg border border-border/60 bg-background/40 px-3"
        >
          <AccordionTrigger className="text-sm">Reveal hint {i + 1}</AccordionTrigger>
          <AccordionContent className="text-sm text-muted-foreground">{h}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function CodeBlock({ children, label }: { children: string; label?: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/60 overflow-hidden">
      {label && (
        <div className="border-b border-border bg-card/60 px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
      )}
      <pre className="p-3 text-xs leading-relaxed text-foreground/90 overflow-x-auto">
        <code>{children}</code>
      </pre>
    </div>
  );
}
