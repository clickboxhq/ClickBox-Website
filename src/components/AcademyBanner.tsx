import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/scroll/ScrollReveal";
import academyPhoto from "@/assets/academy-soc.jpg";

/** Homepage advert for ClickBox Academy. id="training" keeps older /#training links working. */
const AcademyBanner = () => (
  <section id="training" className="section-padding scroll-mt-20 border-t border-white/5">
    <div className="mx-auto max-w-7xl">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-2xl border border-white/15">
          <img
            src={academyPhoto}
            alt="Security analysts working in a security operations center"
            width={1200}
            height={900}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20 md:bg-gradient-to-r md:from-black md:via-black/80 md:to-black/10"
            aria-hidden
          />
          <div className="relative flex min-h-[460px] max-w-2xl flex-col justify-end p-6 md:justify-center md:p-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">ClickBox Academy</p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white md:text-4xl">
              Build practical cybersecurity skills.
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-[#BDC4C6]">
              Hands-on, instructor-led cybersecurity and SOC training for individuals.
            </p>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-3xl font-bold text-white md:text-4xl">₦350,000</span>
              <span className="text-lg text-[#BDC4C6]">
                <span className="sr-only">Regular price </span>
                <s>₦400,000</s>
              </span>
            </p>
            <p className="mt-1 text-sm text-[#BDC4C6]">Pay in two instalments.</p>
            <Link
              to="/academy"
              className="group mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#E5E5E5]"
            >
              Explore ClickBox Academy
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default AcademyBanner;
