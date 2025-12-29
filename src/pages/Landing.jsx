import { NavLink } from "react-router-dom";
import { Sparkles, Image, MapPin, Shield } from "lucide-react";
import { Card, Button, GhostButton } from "../components/ui.jsx";

function Feature({ icon: Icon, title, desc }) {
  return (
    <Card className="h-full">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-white/10 p-2 ring-1 ring-white/10">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm text-white/65">{desc}</div>
        </div>
      </div>
    </Card>
  );
}

export default function Landing() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <Sparkles className="h-4 w-4" />
            Personality match + image analysis + microinsights
          </div>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Find a home that fits your <span className="text-white/70">life</span>,
            not just your filters.
          </h1>

          <p className="text-base text-white/65">
            Search listings normally—then let AI score vibe, light, style, layout,
            and location tradeoffs so you can decide faster and smarter.
          </p>

          <div className="flex flex-wrap gap-3">
            <NavLink to="/search">
              <Button>Search homes</Button>
            </NavLink>
            <NavLink to="/signup">
              <GhostButton>Create an account</GhostButton>
            </NavLink>
          </div>

          <div className="text-xs text-white/45">
            Tip: start with Search, then personalize later.
          </div>
        </div>

        <Card className="p-6 md:p-8">
          <div className="space-y-4">
            <div className="text-sm font-semibold">Example microinsights</div>
            <div className="space-y-3 text-sm text-white/70">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                “Natural-light score is high. Most photos show large windows and bright rooms.”
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                “Quiet vibe: few major roads nearby and more single-family homes on this street.”
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                “Good for hosting: open kitchen layout and a larger common area vs similar listings.”
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Feature
          icon={Sparkles}
          title="Personality matching"
          desc="Turn preferences into a ranking signal (quiet, social, minimalist, outdoorsy, etc.)."
        />
        <Feature
          icon={Image}
          title="Image-based scoring"
          desc="Detect style, brightness, finishes, and layout signals from photos."
        />
        <Feature
          icon={MapPin}
          title="Neighborhood microinsights"
          desc="Useful context around commute, amenities, and tradeoffs—fast."
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Feature
          icon={Shield}
          title="Built to scale"
          desc="Frontend stays fast while backend handles scoring + caching + analysis jobs."
        />
        <Card>
          <div className="text-sm font-semibold">Ready to explore?</div>
          <div className="mt-2 text-sm text-white/65">
            Start with a simple search. Add personality matching after.
          </div>
          <div className="mt-4 flex gap-3">
            <NavLink to="/search">
              <Button>Go to Search</Button>
            </NavLink>
            <NavLink to="/login">
              <GhostButton>Login</GhostButton>
            </NavLink>
          </div>
        </Card>
      </section>
    </div>
  );
}
