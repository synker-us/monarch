import { motion } from 'framer-motion';

const industries = [
  {
    name: 'Pest Control',
    value: 'Turn one-time treatments into repeat annual plans.'
  },
  {
    name: 'Real Estate',
    value: 'Stay top-of-mind after closing and generate referrals.'
  },
  {
    name: 'Travel Advisors',
    value: 'Delight clients post-trip and increase repeat bookings.'
  }
];

const steps = [
  'Connect your CRM or upload a client list.',
  'AI writes personalized thank you messages in your brand voice.',
  'Cards are handwritten, stamped, and mailed automatically.'
];

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container nav">
          <div className="logo">Monarch</div>
          <a href="#cta" className="btn btn-small">Book Demo</a>
        </div>
      </header>

      <main>
        <section className="hero container">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            AI + Handwritten Direct Mail
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Send handwritten thank you cards that drive retention and referrals.
          </motion.h1>

          <motion.p
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Automated, personal, and measurable. Perfect for relationship-driven businesses where one extra referral changes the month.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a id="cta" href="#waitlist" className="btn">Join Waitlist</a>
            <a href="#how" className="link">How it works</a>
          </motion.div>
        </section>

        <section className="container" id="industries">
          <h2>Built for high-trust industries</h2>
          <div className="grid three">
            {industries.map((item, index) => (
              <motion.article
                key={item.name}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <h3>{item.name}</h3>
                <p>{item.value}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="container" id="how">
          <h2>How it works</h2>
          <div className="grid three">
            {steps.map((step, index) => (
              <motion.div
                key={step}
                className="step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="step-num">{index + 1}</div>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="container" id="pricing">
          <h2>Simple pricing</h2>
          <motion.div
            className="pricing"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="price-row">
              <span>One-time setup</span>
              <strong>$100</strong>
            </div>
            <div className="price-row">
              <span>Per handwritten card</span>
              <strong>$3</strong>
            </div>
            <p className="pricing-note">Includes AI-generated copy, handwriting, postage, and mailing automation.</p>
            <p className="pricing-note pricing-proof">If this software gets you one more deal, it pays for itself.</p>
          </motion.div>
        </section>

        <section className="container" id="waitlist">
          <motion.div
            className="cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Start your first campaign in under 15 minutes.</h2>
            <p>No design work. No handwriting labor. Just client delight at scale.</p>
            <form className="form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Work email" aria-label="Work email" />
              <button className="btn" type="submit">Request Access</button>
            </form>
          </motion.div>
        </section>
      </main>

      <footer className="footer container">
        <p>© {new Date().getFullYear()} Monarch. All rights reserved.</p>
      </footer>
    </div>
  );
}
