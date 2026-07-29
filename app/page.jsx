import Image from "next/image";
import SignupForm from "../components/SignupForm";
import { EVENT } from "../lib/config";

export default function Home() {
  return (
    <main>
      <div className="topbar" />

      <section className="hero">
        <Image
          src="/logo.png"
          alt={`${EVENT.title} ${EVENT.year} logo`}
          width={250}
          height={250}
          className="logo"
          priority
        />
        <div className="memory">In loving memory of Alan &ldquo;Big Al&rdquo; Handy</div>
        <h1>{EVENT.date}</h1>
        <div className="course">
          <a href={EVENT.courseMapUrl} target="_blank" rel="noopener noreferrer">
            {EVENT.course}
          </a>
          <span className="course-town">{EVENT.courseAddress}</span>
        </div>

        <div className="rule">
          <div className="line" />
          <div className="ball" />
          <div className="line" />
        </div>

        <div className="details">
          <div className="detail">
            <div className="label">Format</div>
            <div className="value">{EVENT.format}</div>
          </div>
          <div className="detail">
            <div className="label">Entry</div>
            <div className="value">$300</div>
            <div className="sub">per team</div>
          </div>
          <div className="detail">
            <div className="label">Tee Time</div>
            <div className="value">{EVENT.flights[0]}</div>
            <div className="sub">one morning flight</div>
          </div>
        </div>

        <div>
          <span className="raffle">50/50 RAFFLE</span>
        </div>

        <div>
          <a className="cta" href="#signup">
            Sign Your Team Up ↓
          </a>
        </div>
      </section>

      <section className="signup-section" id="signup">
        <div className="signup-inner">
          <h2>Team Signup</h2>
          <p className="blurb">
            Enter your team below &mdash; one {EVENT.flights[0]} flight, spots are limited,
            first come, first served. Questions? Contact {EVENT.contactName} at{" "}
            <a href={EVENT.contactPhoneHref} style={{ color: "var(--gold)", fontWeight: 700 }}>
              {EVENT.contactPhone}
            </a>
            .
          </p>
          <SignupForm />
        </div>
      </section>

      <section className="merch" id="merch">
        <div className="merch-inner">
          <div className="merch-eyebrow">Shirts &middot; Hats &middot; Huggies</div>
          <h2>Tournament Merch Will Be Available</h2>
          <p className="merch-blurb">
            Big Al gear in black and gold, featuring the 2026 memorial logo &mdash;
            get out of the way&hellip; let the big dog eat!
          </p>

          <div className="merch-grid">
            <figure className="merch-card">
              <Image
                src="/merch/shirt-front.jpg"
                alt="Black t-shirt with the gold Big Al 2026 Memorial logo on the chest"
                width={1200}
                height={900}
              />
              <figcaption>
                <div className="merch-name">Memorial Tee</div>
                <div className="merch-desc">
                  Crest on the chest, full tournament design across the back
                </div>
              </figcaption>
            </figure>
            <figure className="merch-card">
              <Image
                src="/merch/hat-side.jpg"
                alt="Black trucker hat with the gold Big Al Memorial Golf Tournament logo"
                width={1200}
                height={960}
              />
              <figcaption>
                <div className="merch-name">Trucker Hat</div>
                <div className="merch-desc">
                  Structured front, mesh back, stitched tournament crest
                </div>
              </figcaption>
            </figure>
            <figure className="merch-card">
              <Image
                src="/merch/huggie.jpg"
                alt="Black can huggie with the gold Big Al Memorial Golf Tournament logo"
                width={1183}
                height={1329}
              />
              <figcaption>
                <div className="merch-name">Can Huggie</div>
                <div className="merch-desc">
                  Keeps the cold ones cold through all 18 &mdash; and the 19th hole
                </div>
              </figcaption>
            </figure>
          </div>

          <figure className="merch-feature">
            <Image
              src="/merch/shirt-back.jpg"
              alt="Front and back views of the Big Al Memorial Golf Tournament t-shirt"
              width={1200}
              height={960}
            />
          </figure>

          <div className="merch-flyer-note">
            <div className="merch-flyer-title">
              Keep a lookout for the shirt order form flyer!
            </div>
            <p>Sizes, pricing, and how to order will all be on the flyer &mdash; coming soon.</p>
          </div>
        </div>
      </section>

      <section className="contact">
        <h2>Questions or want to help?</h2>
        <p>Golf outing contact &mdash; {EVENT.contactName}</p>
        <a className="phone" href={EVENT.contactPhoneHref}>
          {EVENT.contactPhone}
        </a>
      </section>

      <footer>
        <div className="mem">Get out of the way&hellip; let the big dog eat!</div>
        <div className="sub">
          {EVENT.title} &middot; {EVENT.date} &middot; {EVENT.course}
        </div>
      </footer>
    </main>
  );
}
