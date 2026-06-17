import useScrollReveal from '../hooks/useScrollReveal';

export default function PrivacyPolicy() {
  useScrollReveal();

  return (
      <>
        <header className="page-hero">
          <div className="container">
            <div className="eyebrow" data-a="up">Legal</div>
            <h1 data-a="up" data-d="1">Privacy <span className="text-gold">Policy</span></h1>
            <p data-a="up" data-d="2">
              How Rhine Media collects, uses and protects your information.
            </p>
          </div>
        </header>

        <main className="page-body">
          <div className="container">
            <div className="legal-wrap" data-a="up">
              <div className="legal-meta">Last updated: January 1, 2026</div>

              <h2>1. Information We Collect</h2>
              <p>
                When you contact us through our website, Telegram, email or any other channel, we may collect
                personal information such as your name, email address, company name, messaging handle and the
                details of your enquiry, including your vertical and monthly budget range.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information you provide to respond to your enquiries, prepare proposals, manage active
                campaigns, and improve our services. We do not sell your personal information to third parties.
              </p>
              <ul>
                <li>Responding to contact form submissions and enquiries.</li>
                <li>Setting up and managing advertising campaigns on your behalf.</li>
                <li>Sending performance reports and account-related communications.</li>
              </ul>

              <h2>3. Data Sharing</h2>
              <p>
                We may share necessary campaign data with advertising networks, tracking platforms and affiliate
                partners strictly for the purpose of delivering and reporting on the services you have requested.
                We do not share your personal data for unrelated marketing purposes without your consent.
              </p>

              <h2>4. Data Retention</h2>
              <p>
                We retain personal information for as long as necessary to provide our services and comply with
                legal obligations. You may request deletion of your data at any time by contacting us.
              </p>

              <h2>5. Cookies and Tracking</h2>
              <p>
                Our website may use cookies and similar technologies to understand site usage and improve user
                experience. You can control cookie preferences through your browser settings.
              </p>

              <h2>6. Your Rights</h2>
              <p>
                Depending on your jurisdiction, you may have the right to access, correct, or request deletion of
                your personal data, as well as to object to or restrict certain processing activities.
              </p>

              <h2>7. Contact Us</h2>
              <p>
                For any privacy-related questions or requests, please reach out via our{' '}
                <a href="/contact">Contact page</a> or email us at hello@rhine-media.com.
              </p>
            </div>
          </div>
        </main>
      </>
  );
}