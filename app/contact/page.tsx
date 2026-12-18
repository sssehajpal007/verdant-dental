import {BookingForm} from '@/components/booking-form'

export default function ContactPage(){
  return (
    <main className="contact-page">
      <header className="container page-header">
        <span className="eyebrow">LET&apos;S TALK</span>
        <h1>Your next chapter <em>starts here.</em></h1>
        <p>Whether you&apos;re due for a checkup or ready for a change, we&apos;ll make your next step feel easy.</p>
      </header>

      <section className="container section contact-layout">
        <BookingForm showCallFallback={false}/>

        <aside className="contact-info" aria-label="Clinic contact details and location">
          <div className="contact-block">
            <h2 className="contact-block-title">Connect with us:</h2>
            <div className="contact-social-row">
              <a
                className="contact-social-link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verdant Dental on Instagram"
              >
                <img src="/images/social/instagram-3d.png" alt="Instagram" width={48} height={48}/>
              </a>
              <a
                className="contact-social-link"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verdant Dental on Facebook"
              >
                <img src="/images/social/facebook-3d.png" alt="Facebook" width={48} height={48}/>
              </a>
              <a
                className="contact-social-link"
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Verdant Dental on WhatsApp"
              >
                <img src="/images/social/whatsapp-3d.png" alt="WhatsApp" width={48} height={48}/>
              </a>
              <a
                className="contact-social-link"
                href="tel:+919876543210"
                aria-label="Call Verdant Dental at +91 98765 43210"
              >
                <img src="/images/social/phone-3d.png" alt="Call us" width={48} height={48}/>
              </a>
              <a
                className="contact-social-link"
                href="mailto:care@verdantdental.in"
                aria-label="Email Verdant Dental"
              >
                <img src="/images/social/email-3d.png" alt="Email us" width={48} height={48}/>
              </a>
            </div>
          </div>

          <div className="contact-block">
            <h2 className="contact-block-title">Visit Us:</h2>
            <p className="contact-address">
              8A Road No. 12, Banjara Hills,<br/>
              Hyderabad, Telangana 500034
            </p>
          </div>

          <div className="contact-hours-strip">
            <span><b>Hours:</b> Mon–Fri 8:00–17:00 · Sat–Sun 9:30–17:30</span>
          </div>

          <div className="contact-map-box">
            <iframe
              title="Verdant Dental location map"
              src="https://www.google.com/maps?q=8A%20Road%20No.%2012%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana%20500034&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>
    </main>
  )
}
