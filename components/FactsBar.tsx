import { CalendarDays, MapPin, Users } from "lucide-react";
import { facts } from "@/lib/content";

const icons = [Users, CalendarDays, MapPin];

export function FactsBar() {
  return (
    <div className="facts-grid">
      {facts.map((fact, index) => {
        const Icon = icons[index] ?? MapPin;
        return (
          <div className="fact-card" key={fact.label}>
            <span className="fact-icon" aria-hidden="true">
              <Icon size={19} />
            </span>
            <div className="fact-copy">
              <small>{fact.label}</small>
              <b>{fact.value}</b>
            </div>
          </div>
        );
      })}
    </div>
  );
}
