import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div>
            <Link to="/" className="logo">
              <div className="logo-mark">RM</div>
              <div className="logo-name">Rhine <span>Media</span></div>
            </Link>
            <p className="fb-desc">
              Premium performance media buying for the world&apos;s most ambitious advertisers and affiliate partners. Built for scale. Optimised for ROI.
            </p>
            <div className="footer-social">
              <a href="#" className="soc-btn" aria-label="Telegram">✈</a>
              <a href="#" className="soc-btn" aria-label="LinkedIn">in</a>
              <a href="#" className="soc-btn" aria-label="Twitter / X">𝕏</a>
              <a href="#" className="soc-btn" aria-label="Skype">☁</a>
            </div>
          </div>

          <div>
            <h4 className="fc-head">Verticals</h4>
            <ul className="fc-links">
              <li><a href="/#verticals">Dating Traffic</a></li>
              <li><a href="/#verticals">Nutra Campaigns</a></li>
              <li><a href="/#verticals">Gambling / iGaming</a></li>
              <li><a href="/#verticals">Sweepstakes</a></li>
              <li><a href="/#verticals">Crypto Offers</a></li>
              <li><a href="/#verticals">Adult</a></li>
            </ul>
          </div>

          <div>
            <h4 className="fc-head">Traffic Sources</h4>
            <ul className="fc-links">
              <li><a href="/#traffic">Google Ads</a></li>
              <li><a href="/#traffic">Meta Ads</a></li>
              <li><a href="/#traffic">TikTok Ads</a></li>
              <li><a href="/#traffic">PropellerAds</a></li>
              <li><a href="/#traffic">Native Ads</a></li>
              <li><a href="/#traffic">Push &amp; Pop</a></li>
            </ul>
          </div>

          <div>
            <h4 className="fc-head">Company</h4>
            <ul className="fc-links">
              <li><a href="/#why-us">About Rhine Media</a></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="/#partners">Partners</a></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copy">© 2026 Rhine Media. All rights reserved. <span style={{ color: 'var(--t3)' }}>rhine-media.com</span></p>
          <nav className="f-legal" aria-label="Legal">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
