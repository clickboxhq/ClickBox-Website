import { CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/scroll/ScrollReveal";
import { TallyEmbed } from "@/components/forms/TallyEmbed";

/** Tally form: "ClickBox Cybersecurity Training Registration". */
const TRAINING_FORM_ID = "GeLDVj";

const highlights = [
  "Built for individuals who want to start or grow a career in cybersecurity",
  "Focused on practical security operations (SOC) skills",
  "Guided by an instructor, with hands-on practice",
];

const TrainingSection = () => (
  <section id="training" className="section-padding scroll-mt-20 border-t border-white/5">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <p className="section-label mb-3">Training for Individuals</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            Build practical cybersecurity skills with ClickBox.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Learn how security teams monitor, investigate, and respond to threats. Complete the form
            to register, and our team will contact you with the next steps.
          </p>
          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.5} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            Training for your company instead?{" "}
            <a href="/contact" className="text-foreground underline underline-offset-4 hover:text-primary">
              Contact our team
            </a>
            .
          </p>
        </ScrollReveal>

        <div className="glass-card p-6 md:p-8">
          <h3 className="mb-6 font-heading text-xl font-semibold text-foreground">
            Register for the training
          </h3>
          <TallyEmbed
            formId={TRAINING_FORM_ID}
            height={1250}
            title="ClickBox Cybersecurity Training Registration"
          />
        </div>
      </div>
    </div>
  </section>
);

export default TrainingSection;
