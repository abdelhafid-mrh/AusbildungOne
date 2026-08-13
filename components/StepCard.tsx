interface StepCardProps {
  number: string;
  icon: string;
  title: string;
  description: string;
  accent: "red" | "green";
}

const ACCENT_BORDER: Record<StepCardProps["accent"], string> = {
  red: "border-brand-red",
  green: "border-brand-green",
};

export function StepCard({ number, icon, title, description, accent }: StepCardProps) {
  return (
    <div className={`relative flex-1 border-l-[3px] ${ACCENT_BORDER[accent]} pl-6`}>
      <span
        className="absolute -top-4 right-0 select-none font-display text-[100px] font-black leading-none text-brand-black/[0.06] lg:text-[120px]"
        aria-hidden="true"
      >
        {number}
      </span>
      <span className="relative block text-4xl">{icon}</span>
      <h3 className="relative mt-4 font-display text-2xl font-bold text-brand-black">
        {title}
      </h3>
      <p className="relative mt-2 text-base text-brand-black/60">{description}</p>
    </div>
  );
}
