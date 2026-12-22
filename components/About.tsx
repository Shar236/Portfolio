"use client";

import { HoverPreview } from "./HoverPreview";

export function About() {
  return (
    <section id="about" className="p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Hello
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          B.Tech CSE · CT University (2023–2027)
        </span>
      </div>

      <ul className="screen-line-top flex max-w-2xl flex-col gap-2.5 pt-3 text-[15px] leading-[1.6] text-muted-foreground/90">
        <li className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[9px] size-1.5 shrink-0 bg-muted-foreground/70"
          />
          <p>
            I&apos;m <span className="font-medium text-foreground">Sharvan Kumar</span>, a
            computer science student and full stack developer from Punjab, India.
            I enjoy building useful products, developing scalable applications, and
            exploring new technologies.
          </p>
        </li>

        <li className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[9px] size-1.5 shrink-0 bg-muted-foreground/70"
          />
          <p>
            I work across frontend, backend, databases, and modern development
            tools — shipping platforms including{" "}
            <HoverPreview
              label="Apex Vouchers"
              href="https://apexvouchers.com/"
              title="Apex Vouchers"
              subtitle="apexvouchers.com"
              image="/images/projects/apex-vouchers.webp"
              accentClass="text-[#fe6e00]"
            />
            ,{" "}
            <HoverPreview
              label="G3B Education"
              href="https://www.g3beducation.com/"
              title="G3B Education"
              subtitle="g3beducation.com"
              image="/images/projects/g3b-education.png"
              accentClass="text-[#00a5ef]"
            />
            ,{" "}
            <HoverPreview
              label="Passion Maths Study"
              href="https://passionmathstudy.in/"
              title="Passion Maths Study"
              subtitle="passionmathstudy.in"
              image="/images/projects/passion-maths-study.png"
              accentClass="text-[#00a544]"
            />
            , and{" "}
            <HoverPreview
              label="CO-PO Attainment Calculator"
              href="https://github.com/Rohit-Setia/CO-PO_Attainment-Calculator"
              title="CO-PO Attainment Calculator"
              subtitle="React · Express · MySQL · OBE"
              accentClass="text-[#a685ff]"
            />
            . My interests include software engineering, SaaS development, and
            AI-powered applications.
          </p>
        </li>

        <li className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[9px] size-1.5 shrink-0 bg-muted-foreground/70"
          />
          <p>
            I enjoy turning ideas into functional products and continuously
            improving my engineering skills. I&apos;m currently open to{" "}
            <span className="text-foreground">
              collaboration, internships, and software engineering opportunities
            </span>
            .
          </p>
        </li>
      </ul>
    </section>
  );
}
