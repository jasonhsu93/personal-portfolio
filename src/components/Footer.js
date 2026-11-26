import { ArrowUpRight, ArrowUp } from "react-bootstrap-icons";
import { profile } from "../data/resume";

export const Footer = () => (
  <footer className="siteFooter" id="contact">
    <div className="container">
      <div className="contactRow">
        <div>
          <p className="eyebrow">Have something in mind?</p>
          <h2>
            Let’s build something
            <br />
            <span>worth sharing.</span>
          </h2>
        </div>
        <a className="contactLink" href={`mailto:${profile.email}`}>
          Say hello <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="footerInner">
        <a className="brand footerBrand" href="#about">
          <img
            className="brandMark"
            src={`${process.env.PUBLIC_URL}/favicon.svg`}
            alt=""
          />
          <span>{profile.name}</span>
        </a>
        <div className="footerLinks" aria-label="Social links">
          <a href={`mailto:${profile.email}`}>
            Email <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={profile.youtube} target="_blank" rel="noopener noreferrer">
            YouTube <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <a className="backToTop" href="#about">
          Back to top <ArrowUp aria-hidden="true" />
        </a>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} {profile.name} · Built with curiosity.
      </p>
    </div>
  </footer>
);
