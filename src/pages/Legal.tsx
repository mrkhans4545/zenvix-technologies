import { Link } from "react-router-dom";
export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy matters. This page explains the information you may share with Zenvix Technologies through this website and how it is handled."
      sections={[
        [
          "Information you provide",
          "When you contact us, you may provide your name, email address, phone number, service interest and project details. Please do not send sensitive personal information through the enquiry form.",
        ],
        [
          "How information is used",
          "We use enquiry details to respond to your message, understand your requirements and communicate about a potential project. We do not sell personal information.",
        ],
        [
          "Email delivery",
          "The contact form is designed to use EmailJS, a third-party email delivery service, directly from your browser. Information submitted through the form may be processed by EmailJS in accordance with its own policies.",
        ],
        [
          "Cookies and analytics",
          "This website does not intentionally include advertising cookies or analytics tracking. Hosting providers and embedded third-party services may process technical data as described in their own notices.",
        ],
        [
          "Data retention and your choices",
          "We retain enquiry information only as reasonably necessary for communication and business records. To request access, correction or deletion of information you have submitted, contact support@zenvixtechnologies.com.",
        ],
        [
          "Updates",
          "We may update this policy as the website or our practices change. The updated version will be published on this page.",
        ],
      ]}
    />
  );
}
export function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="By accessing this website, you agree to the terms below. If you do not agree, please do not use the website."
      sections={[
        [
          "Website content",
          "The content on this website is provided for general information about Zenvix Technologies and its services. It may be updated or changed without notice.",
        ],
        [
          "No professional advice",
          "Website content is not legal, financial or other professional advice. Project scope, pricing, timelines and deliverables are confirmed separately in a written proposal or agreement.",
        ],
        [
          "Illustrative portfolio",
          "The portfolio describes the solutions developed by Zenvix Technologies. Interface illustrations are representative mockups, not live product screenshots, client endorsements or measured performance results.",
        ],
        [
          "Intellectual property",
          "Unless stated otherwise, the website design, copy, graphics and branding are owned by or licensed to Zenvix Technologies. You may not reproduce or distribute website materials for commercial use without prior written permission.",
        ],
        [
          "Third-party services",
          "This website may link to third-party websites or use third-party services. We do not control and are not responsible for their content, availability or policies.",
        ],
        [
          "Limitation of liability",
          "To the extent permitted by applicable law, Zenvix Technologies is not liable for loss arising from reliance on general website information or temporary website unavailability.",
        ],
        [
          "Contact",
          "Questions about these terms can be sent to support@zenvixtechnologies.com.",
        ],
      ]}
    />
  );
}
function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: string[][];
}) {
  return (
    <section className="legal-page">
      <div className="container legal-container">
        <span className="eyebrow">
          <i /> THE IMPORTANT DETAILS
        </span>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-date">LAST UPDATED: 22 DECEMBER 2026</p>
        {sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <p className="legal-contact">
          For questions,{" "}
          <a href="mailto:support@zenvixtechnologies.com">contact our team</a>{" "}
          or return to the <Link to="/">homepage</Link>.
        </p>
      </div>
    </section>
  );
}
