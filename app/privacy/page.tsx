import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "QuickCalc privacy policy. How we handle your data and use of cookies.",
}

const section = (title: string, body: string) => ({ title, body })

const sections = [
  section("Who We Are", "QuickCalc (quickcalc.vercel.app) provides free UK financial calculators. We are committed to protecting your privacy and being transparent about how we operate."),
  section("Data We Collect", "QuickCalc does not require you to create an account or provide any personal information to use our calculators. All calculations happen entirely in your browser — no input data is ever sent to our servers or stored anywhere."),
  section("Cookies", "We use Google AdSense to display advertisements. Google may use cookies to show you relevant ads based on your browsing history. You can opt out of personalised advertising at any time via Google’s Ad Settings at g.co/adsettings."),
  section("Google AdSense", "We participate in the Google AdSense programme. Google, as a third-party vendor, uses cookies to serve ads on our site. Google’s use of advertising cookies enables it and its partners to serve ads based on your visit to our site and/or other sites on the internet. You may opt out of personalised advertising by visiting Google’s Ads Settings."),
  section("Analytics", "We may use anonymised analytics to understand how our calculators are used. This data cannot be used to identify individual users."),
  section("Third-Party Links", "Our site may contain links to external websites. We are not responsible for the privacy practices or content of those sites."),
  section("Children’s Privacy", "QuickCalc is not directed at children under the age of 13. We do not knowingly collect personal information from children."),
  section("Changes to This Policy", "We may update this privacy policy from time to time. Any changes will be posted on this page with an updated date."),
  section("Contact Us", "If you have any questions about this privacy policy, please contact us at hello@quickcalc.co.uk"),
]

export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "4rem 1.5rem 6rem" }}>

      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ display: "inline-flex", background: "#f0b42918", borderRadius: "8px", padding: "0.3rem 0.75rem", marginBottom: "0.75rem" }}>
          <span style={{ color: "#f0b429", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Legal</span>
        </div>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, color: "#0a0f1e", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "0.5rem" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#9ca3af", fontSize: "0.875rem" }}>Last updated: March 2025</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {sections.map((s, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "1.75rem", boxShadow: "0 2px 12px rgba(10,15,30,0.04)" }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "1rem", fontWeight: 700, color: "#0a0f1e", marginBottom: "0.6rem" }}>{s.title}</h2>
            <p style={{ color: "#4b5563", fontSize: "0.925rem", lineHeight: 1.8 }}>{s.body}</p>
          </div>
        ))}
      </div>

    </div>
  )
}
