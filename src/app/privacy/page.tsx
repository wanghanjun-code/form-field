export const metadata = { title: 'Privacy & enquiries' };
export default function Privacy() {
  return (
    <main id="main" className="legal page-width">
      <div className="eyebrow">CLEAR FROM THE START</div>
      <h1>Privacy & enquiries</h1>
      <p>
        This is a development storefront for Form & Field, a temporary brand. It is not currently
        accepting paid orders.
      </p>
      <h2>What an enquiry contains</h2>
      <p>
        When you submit a form, it includes your name, work email, company, destination country and
        postal code, requested product, color, quantity, branding method, notes and any uploaded
        logo. A request reference and submission timestamp are also stored.
      </p>
      <h2>Where it goes</h2>
      <p>
        In local development, submissions are stored on the operator’s computer. When a Supabase
        inbox is configured, submissions are stored in that project’s database instead. The
        confirmation screen tells you whether a request was saved locally or received by the
        connected inbox. No confirmation email is automatically sent.
      </p>
      <h2>Your logo</h2>
      <p>
        Logo previews and PDF downloads are processed in your browser. A resized PNG of the logo is
        sent to the inbox only when you submit an enquiry and give consent. Upload only artwork you
        are authorized to use.
      </p>
      <h2>Use and retention</h2>
      <p>
        Enquiry information is used to evaluate the requested product and quotation. This demo does
        not use advertising trackers. Connected inboxes use a one-way fingerprint of the request IP
        for rate limiting. Test enquiries should be deleted after testing. Do not enter confidential
        information into this demo.
      </p>
      <h2>Before public launch</h2>
      <p>
        The business operator must replace this development notice with its identity, contact
        details, applicable retention period and a working process for access or deletion requests
        before collecting enquiries from real customers.
      </p>
    </main>
  );
}
