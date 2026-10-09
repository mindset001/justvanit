import { Check, Clock } from "lucide-react";

const STEP_LABELS = [
  "Provide\nMoving Details",
  "Compare\nQuote",
  "Secure\nBooking",
  "Payment\nCompleted",
  "Job/Move\nConfirmed",
  "Moving\nCompleted",
  "Customer\nConfirmation",
  "Payment\nReleased",
];

const circleClass = (isDone: boolean, isCurrent: boolean) =>
  `flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
    isDone
      ? "bg-emerald-600 text-white"
      : isCurrent
        ? "border-2 border-indigo-500 bg-white text-indigo-600"
        : "bg-zinc-200 text-zinc-500"
  }`;

function StepIcon({ step, isDone, isCurrent }: { step: number; isDone: boolean; isCurrent: boolean }) {
  return isDone ? <Check className="size-4" /> : isCurrent ? <Clock className="size-4" /> : <>{step}</>;
}

export function ProgressStepper({ currentStep }: { currentStep: number }) {
  return (
    <>
      {/* Vertical stepper below lg */}
      <ol className="flex flex-col lg:hidden">
        {STEP_LABELS.map((label, i) => {
          const step = i + 1;
          const isDone = step < currentStep;
          const isCurrent = step === currentStep;
          const isLast = step === STEP_LABELS.length;

          return (
            <li key={step} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center">
                <span className={circleClass(isDone, isCurrent)}>
                  <StepIcon step={step} isDone={isDone} isCurrent={isCurrent} />
                </span>
                {!isLast && (
                  <div className={`min-h-4 w-px flex-1 ${isDone ? "bg-emerald-600" : "bg-zinc-200"}`} />
                )}
              </div>
              <p
                className={`pt-1.5 text-sm leading-5 ${isLast ? "" : "pb-4"} ${
                  isCurrent ? "font-semibold text-indigo-600" : "text-zinc-500"
                }`}
              >
                {step}. {label.replace("\n", " ")}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Horizontal stepper from lg */}
      <div className="hidden items-start lg:flex">
        {STEP_LABELS.map((label, i) => {
          const step = i + 1;
          const isDone = step < currentStep;
          const isCurrent = step === currentStep;

          return (
            <div key={step} className="flex flex-1 items-start last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <span className={circleClass(isDone, isCurrent)}>
                  <StepIcon step={step} isDone={isDone} isCurrent={isCurrent} />
                </span>
                <p
                  className={`whitespace-pre-line text-center text-[11px] leading-tight ${
                    isCurrent
                      ? "font-semibold text-indigo-600"
                      : "text-zinc-500"
                  }`}
                >
                  {step}. {label}
                </p>
              </div>
              {step < STEP_LABELS.length && (
                <div
                  className={`mt-4 h-px flex-1 ${isDone ? "bg-emerald-600" : "bg-zinc-200"}`}
                />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
