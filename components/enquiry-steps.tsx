const steps = ["Send your details", "We check age and subjects", "You apply before the date"];

export function EnquirySteps() {
  return (
    <section className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">How enquiry works</p>
      <div className="grid gap-6 min-[720px]:grid-cols-3">
        {steps.map((step, index) => (
          <p key={step}>
            <span className="text-[32px] font-bold text-blue">{index + 1}</span>
            <br />
            {step}
          </p>
        ))}
      </div>
    </section>
  );
}
