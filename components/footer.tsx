"use client"

import { MapPin, Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact-section" className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 py-16 md:py-20">
          {/* Brand Section */}
          <div className="animate-slideInLeft">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <span className="text-xl font-bold text-white">S</span>
              </div>
              <div>
                <div className="font-bold text-base">SANSKRITI</div>
                <div className="text-xs text-white/80">Public School</div>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Character building and all-round personality development through excellence in education.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-slideInLeft" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-bold text-base mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/80">
              {[
                { label: "HOME", href: "#home" },
                { label: "FACILITIES", href: "#about-section" },
                { label: "GALLERY", href: "#gallery-section" },
                { label: "MANDATORY PUBLIC DISCLOSURE", href: "#leadership-section" },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-white hover:translate-x-1 transition-all inline-block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-slideInLeft" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-bold text-base mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-secondary" />
                <p>
                  Sanskriti Public School
                  <br />
                  Khandra, Panipat
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-secondary" />
                <p>Contact Us</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-secondary" />
                <p>Email</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="animate-slideInLeft" style={{ animationDelay: "0.3s" }}>
            <h4 className="font-bold text-base mb-6">Get Started</h4>
            <button className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-300 border border-white/30 font-semibold w-full hover:shadow-lg backdrop-blur-sm">
              Contact Us
            </button>
            <p className="text-xs text-white/70 mt-4 text-center">Join our community of learners and achievers</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center text-white/80 text-sm gap-4">
          <p>© 2025 Sanskriti Public School. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>

        {/* Designer Credit */}
        <div className="text-center py-4 border-t border-white/10 text-white/60 text-xs">
          <p>
            Designed By -{" "}
            <a href="https://www.ayukadevelopers.com" className="hover:text-white transition-colors">
              AYUKA DEVELOPERS (www.ayukadevelopers.com | 9050404553)
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
