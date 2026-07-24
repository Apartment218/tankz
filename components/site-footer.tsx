const HOURS = [
  ["Monday", "6AM - 9:00PM"],
  ["Tuesday", "6AM - 9:00PM"],
  ["Wednesday", "7AM - 9:00PM"],
  ["Thursday", "6AM - 9:00PM"],
  ["Friday", "6AM - 6:00PM"],
  ["Saturday", "10AM"],
  ["Sunday", "10:30AM"],
]

const LINKS = ["Privacy Policy", "Cookie Policy", "Refund Policy", "Liability Waiver", "COVID-19 Information"]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-popover">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-3">
        {/* Address */}
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">Our Address</h3>
          <span className="mt-2 block h-0.5 w-12 bg-primary/70" />
          <address className="mt-5 space-y-1 text-sm uppercase not-italic leading-relaxed text-muted-foreground">
            <p>Tankz Fitness</p>
            <p>Collop Gate Farm</p>
            <p>Manchester Road</p>
            <p>OL10 2PS</p>
            <p className="pt-3">Email: info@jackosgym.co.uk</p>
          </address>
        </div>

        {/* Useful links */}
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">Useful Links</h3>
          <span className="mt-2 block h-0.5 w-12 bg-primary/70" />
          <ul className="mt-5 space-y-2 text-sm uppercase leading-relaxed text-muted-foreground">
            {LINKS.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-foreground">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">Working Hours</h3>
          <span className="mt-2 block h-0.5 w-12 bg-primary/70" />
          <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">
            We look forward to seeing you soon
          </p>
          <ul className="mt-4 space-y-2 text-sm uppercase text-muted-foreground">
            {HOURS.map(([day, time]) => (
              <li key={day} className="flex justify-between gap-4 border-b border-border/40 pb-2">
                <span>{day}</span>
                <span className="text-foreground">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 py-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
        © 2025 · All Rights Reserved
      </div>
    </footer>
  )
}
