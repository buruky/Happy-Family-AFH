import Link from "next/link";
import { homes, nav, site } from "@/content/site";
import { Todo } from "./Todo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <h2>{site.name}</h2>
          <p>Five adult family homes with awake staff overnight and a care plan for every resident.</p>
          <p>
            <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            Licensed by WA DSHS ·{" "}
            {site.licenseNumbers ? `License #${site.licenseNumbers}` : <Todo>WA DSHS license number(s)</Todo>}
          </p>
        </div>
        <div>
          <h2>Our homes</h2>
          <ul>
            {homes.map((h) => (
              <li key={h.slug}>
                <Link href={`/homes/#${h.slug}`}>{h.name}</Link>
                <br />
                {h.address ? h.address.join(", ") : <Todo>address</Todo>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Visit</h2>
          <p>Visiting hours: {site.visitingHours}<br />Tours by appointment</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="text-xs opacity-70 hover:opacity-100">
            Site by{" "}
            <a href="https://www.bkwebstudios.com" target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
              BK Web Studios
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
