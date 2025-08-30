export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the Tracheostomy Care (Children) app.",
};

export default function PrivacyPolicy() {
  return (
    <article>
      <header>
        <h1 style={{ fontSize: 36, lineHeight: 1.2, marginBottom: 8 }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#555" }}>
          Effective date: <strong>30-08-2025</strong>
        </p>
        <p style={{ color: "#555" }}>
          Last updated: <strong>30-08-2025</strong>
        </p>
      </header>

      <p style={{ marginTop: 16 }}>
        This Privacy Policy explains how{" "}
        <strong>KarbonIon</strong> we handles
        information in the <strong>Tracheostomy Care (Children)</strong> mobile
        application (“App”).
      </p>

      <h2 style={{ marginTop: 28 }}>Key points</h2>
      <ul>
        <li>
          The App works <strong>completely offline</strong>. No internet
          connection is required to use it.
        </li>
        <li>
          <strong>No data ever leaves your device.</strong> We do not transmit,
          store, or share any personal information on external servers.
        </li>
        <li>There are <strong>no ads</strong> and no tracking technologies.</li>
        <li>
          The App is purely educational and intended for caregivers/clinicians.
          Children should only use it with adult supervision.
        </li>
      </ul>

      <h2 style={{ marginTop: 28 }}>Information we collect</h2>
      <p>
        We do <strong>not collect or process any personal data</strong>. The App
        only displays offline educational resources such as PDF guides and
        videos. Any notes or activity within the App stay entirely on your
        device.
      </p>

      <h2 style={{ marginTop: 28 }}>Children’s privacy</h2>
      <p>
        The App is not directed to children under 13. It is an educational tool
        for caregivers to support pediatric tracheostomy care. Since the App
        does not collect any personal data, there is no risk of children’s data
        being shared or stored.
      </p>

      <h2 style={{ marginTop: 28 }}>Data retention</h2>
      <p>
        Because we do not collect or store personal data, there is nothing for
        us to retain. All content remains on your device until you uninstall the
        App.
      </p>

      <h2 style={{ marginTop: 28 }}>Security</h2>
      <p>
        Since the App does not connect to the internet or send data externally,
        your information stays secure on your device. We encourage you to use
        your device’s built-in security features (such as PIN, password, or
        biometric lock) to further protect access.
      </p>

      <h2 style={{ marginTop: 28 }}>Changes to this Policy</h2>
      <p>
        We may update this Privacy Policy occasionally. The “Last updated” date
        at the top will always show the latest version. Updates will be included
        in the App and/or on this page.
      </p>

      <h2 style={{ marginTop: 28 }}>Contact us</h2>
      <p>
        If you have any questions about this Privacy Policy, you can reach us
        at:{" "}
        <a href="mailto:info@karbonion.com">
          info@karbonion.com
        </a>
      </p>

      <aside
        style={{
          marginTop: 28,
          padding: 16,
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          background: "#f8fafc",
          fontSize: 14,
          color: "#444",
        }}
      >
        <strong>Note:</strong> This Privacy Policy is provided for
        informational purposes only and does not constitute legal advice.
        Consider consulting a qualified lawyer to ensure compliance with your
        local laws and regulations.
      </aside>
    </article>
  );
}
