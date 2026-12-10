import { ShieldCheck, Target, Trophy, Users } from "lucide-react";
import type { Value } from "@/lib/content";

const icons = {
  target: Target,
  users: Users,
  trophy: Trophy,
  shield: ShieldCheck,
} as const;

type ValueCardProps = {
  value: Value;
  index: number;
};

export function ValueCard({ value, index }: ValueCardProps) {
  const Icon = icons[value.icon];

  return (
    <div className="value-card">
      <span className="value-icon">
        <Icon aria-hidden="true" />
      </span>
      <span className="value-number">{String(index + 1).padStart(2, "0")}</span>
      <h3>{value.title}</h3>
      <p>{value.description}</p>
    </div>
  );
}
