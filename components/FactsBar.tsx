import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import { contact, facts } from "@/lib/content";

const icons = [Users, CalendarDays, MapPin];

export function FactsBar() {
  return (
    <div className="facts-grid">
      {facts.map((fact, index) => {
        const Icon = icons[index] ?? MapPin;
        const isLocation = index === 2;

        if (isLocation) {
          return (
            <a
              className="fact-card fact-card-link"
              key={fact.label}
              href={contact.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${fact.value} en Google Maps`}
            >
              <span className="fact-icon" aria-hidden="true">
                <Icon size={19} />
              </span>
              <div className="fact-copy">
                <small>{fact.label}</small>
                <b>
                  {fact.value}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </b>
              </div>
            </a>
          );
        }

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
