import useScrollReveal from '../hooks/useScrollReveal';

export default function Terms() {
  useScrollReveal();

  return (
      <>
        <header className="page-hero">
          <div className="container">
            <div className="eyebrow" data-a="up">Legal</div>
            <h1 data-a="up" data-d="1">Terms of <span className="text-gold">Service</span></h1>
            <p data-a="up" data-d="2">
              Please read these terms carefully before using Rhine Media&apos;s services.
            </p>
          </div>
        </header>

        <main className="page-body">
          <div className="container">
            <div className="legal-wrap" data-a="up">
              <div className="legal-meta">Last updated: January 1, 2026</div>

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the services provided by Rhine Media (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), including
                traffic acquisition, media buying and related consulting services, you agree to be bound by these
                Terms of Service. If you do not agree with any part of these terms, please do not use our services.
              </p>

              <h2>2. Description of Services</h2>
              <p>
                Rhine Media operates as a performance media buying agency, purchasing and managing advertising
                traffic across multiple channels including but not limited to search, social, native, push, pop
                and programmatic networks, on behalf of advertisers and affiliate partners.
              </p>

              <h2>3. Client Obligations</h2>
              <p>
                Clients are responsible for providing accurate offer details, compliant creatives and landing pages,
                and for ensuring that all promoted products or services comply with applicable laws and the policies
                of the relevant advertising networks. Rhine Media reserves the right to refuse or suspend campaigns
                that violate these requirements.
              </p>
              <ul>
                <li>Provide truthful and complete information about your offer and business.</li>
                <li>Maintain valid tracking and attribution setups for accurate reporting.</li>
                <li>Comply with all GEO-specific advertising regulations.</li>
              </ul>

              <h2>4. Payment Terms</h2>
              <p>
                Pricing models, billing cycles and minimum spend commitments are agreed upon individually with each
                client prior to campaign launch. Late payments may result in suspension of active campaigns.
              </p>

              <h2>5. Limitation of Liability</h2>
              <p>
                Rhine Media is not liable for indirect, incidental or consequential damages arising from the use of
                our services, including but not limited to loss of profits, data or business opportunities. Campaign
                performance figures (ROI, conversion rates, etc.) are estimates based on historical data and are not
                guaranteed.
              </p>

              <h2>6. Termination</h2>
              <p>
                Either party may terminate the cooperation with written notice as specified in the individual service
                agreement. Outstanding payment obligations survive termination of the agreement.
              </p>

              <h2>7. Changes to Terms</h2>
              <p>
                We may update these Terms of Service from time to time. Continued use of our services after changes
                are posted constitutes acceptance of the revised terms.
              </p>

              <h2>8. Contact</h2>
              <p>
                For any questions regarding these Terms of Service, please reach out via our{' '}
                <a href="/contact">Contact page</a> or email us at hello@rhine-media.com.
              </p>
            </div>
          </div>
        </main>
      </>
  );
}