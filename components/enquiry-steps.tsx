import { EnquireButton } from "@/components/enquire-button";

const steps = [
  {
    num: "01",
    title: "Share your details",
    detail: "Tell us the student's current class, mobile number, and the officer or maritime path they aim for.",
  },
  {
    num: "02",
    title: "Eligibility & stream check",
    detail: "Counsellors verify date of birth, domicile, and PCM/PCB/any-stream rules against the latest notice.",
  },
  {
    num: "03",
    title: "Apply & begin training",
    detail: "Complete the official application before the closing date and start written, PT, and SSB preparation.",
  },
];

export function EnquirySteps() {
  return (
    <section className="scroll-mt-24 border-t border-line bg-page py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Admissions Guidance</p>
            <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase">
              Three Steps to Begin
            </h2>
          </div>
          <EnquireButton className="cursor-pointer border border-navy bg-navy px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-blue">
            Start Eligibility Check
          </EnquireButton>
        </div>

        <div className="mt-6 grid gap-4 min-[720px]:grid-cols-3">
          {steps.map((step) => (
            <div key={step.num} className="border border-line border-t-[3px] border-t-navy bg-surface p-5">
              <span className="font-display inline-block bg-navy px-2.5 py-0.5 text-[22px] leading-none font-bold text-gold">
                {step.num}
              </span>
              <h3 className="font-display mt-3 text-[24px] leading-tight font-bold text-navy">{step.title}</h3>
              <p className="mt-1.5 text-[16px] text-soft">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
