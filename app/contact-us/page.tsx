"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactUsPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <main className="w-full">
      <Header />
      {isLoaded && (
        <>
          <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="mb-16 animate-fadeIn text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Contact <span className="text-primary">Us</span>
                </h1>
                <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                  Have questions? We'd love to hear from you. Get in touch with Sanskriti Public School.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Contact Information */}
                <div className="animate-fadeIn" style={{ animationDelay: "100ms" }}>
                  <h2 className="text-2xl font-bold text-foreground mb-8">Reach Us</h2>

                  <div className="space-y-6">
                    {/* Address */}
                    <div className="group p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/20 hover:border-primary/40">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <MapPin className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">Address</h3>
                          <p className="text-foreground/70">
                            Sanskriti Public School, Village Khandra, P.O. Shera, Distt. Panipat, Haryana (Pin Code:
                            132113)
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="group p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/20 hover:border-primary/40">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Mail className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">Email ID</h3>
                          <a
                            href="mailto:spskhandra@gmail.com"
                            className="text-primary hover:text-primary/80 transition-colors"
                          >
                            spskhandra@gmail.com
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="group p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/20 hover:border-primary/40">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Phone className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">Contact No.</h3>
                          <div className="space-y-1">
                            <a
                              href="tel:+919050435037"
                              className="block text-primary hover:text-primary/80 transition-colors"
                            >
                              +91 - 9050435037
                            </a>
                            <a
                              href="tel:+919728011723"
                              className="block text-primary hover:text-primary/80 transition-colors"
                            >
                              +91 - 9728011723
                            </a>
                            <a
                              href="tel:+918396035037"
                              className="block text-primary hover:text-primary/80 transition-colors"
                            >
                              +91 - 8396035037
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Website */}
                    <div className="group p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/20 hover:border-primary/40">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Send className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">Website</h3>
                          <a
                            href="http://www.spskhandra.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:text-primary/80 transition-colors"
                          >
                            www.spskhandra.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="animate-fadeIn" style={{ animationDelay: "200ms" }}>
                  <h2 className="text-2xl font-bold text-foreground mb-8">Write To Us</h2>

                  {submitted ? (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center p-8 bg-green-50 rounded-xl border border-green-200">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-bold text-green-900 mb-2">Thank You!</h3>
                        <p className="text-green-700">Your message has been received. We'll get back to you soon!</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-border/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                          placeholder="Your phone number"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                          placeholder="Message subject"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg border border-border/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-white resize-none"
                          placeholder="Your message..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </>
      )}
    </main>
  )
}
