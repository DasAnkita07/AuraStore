import React from 'react';

const Footer = () => (
  <footer className="border-t border-white/10 py-12 bg-black/20" style={{ marginTop: 'auto' }}>
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-heading gradient-text">AuraStore</h2>
          <p className="text-sm text-muted-foreground">The future of premium shopping. Powered by AI, secured by the best.</p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Shop</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>Wearables</li>
            <li>Audio</li>
            <li>Electronics</li>
            <li>Home</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Contact</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Legal</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookies</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground" style={{ marginTop: '3rem', paddingTop: '2rem', textAlign: 'center' }}>
        © 2026 AuraStore. Built for the Hackathon.
      </div>
    </div>
  </footer>
);

export default Footer;
