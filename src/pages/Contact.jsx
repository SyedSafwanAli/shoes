import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, MapIcon } from "../components/Icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (f) => (e) => setForm((p) => ({ ...p, [f]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success("Message sent! We'll reply within 24 hours.");
  };

  return (
    <>
      <Helmet>
        <title>Contact SoleStep | Get in Touch</title>
        <meta name="description" content="Contact SoleStep for order inquiries, returns, size help, or any questions. WhatsApp, email, or fill our contact form." />
      </Helmet>

      {/* Hero */}
      <section className="bg-black text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">Get in Touch</h1>
            <p className="text-gray-400 text-lg">We're here to help. Reach out anytime.</p>
          </motion.div>
        </div>
      </section>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-black text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4">
                {[
                  { Icon: PhoneIcon, label: "Phone", value: "+92 300 1234567", href: "tel:+923001234567" },
                  { Icon: MailIcon, label: "Email", value: "info@solestep.pk", href: "mailto:info@solestep.pk" },
                  { Icon: MapPinIcon, label: "Address", value: "Gulshan-e-Iqbal, Karachi, Pakistan", href: null },
                  { Icon: ClockIcon, label: "Hours", value: "Mon–Sat, 10am – 8pm", href: null },
                ].map((c) => (
                  <div key={c.label} className="flex gap-4 items-start p-4 bg-gray-50 ">
                    <c.Icon className="w-5 h-5 shrink-0 text-gray-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-gray-900 font-medium hover:text-black transition-colors">{c.value}</a>
                      ) : (
                        <p className="text-gray-900 font-medium">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923001234567?text=Hi!%20I%20need%20help%20with%20my%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-500 hover:bg-green-600 transition-colors text-white p-5 "
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-lg">Chat on WhatsApp</p>
                <p className="text-green-100 text-sm">Usually replies within minutes</p>
              </div>
            </a>

            {/* Map placeholder */}
            <div className=" overflow-hidden bg-gray-100 aspect-video flex items-center justify-center border border-gray-200">
              <div className="text-center p-6">
                <MapIcon className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-600 font-medium">Gulshan-e-Iqbal, Karachi</p>
                <a
                  href="https://maps.google.com/?q=Gulshan-e-Iqbal+Karachi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 underline mt-2 block"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-100  p-8">
              <h2 className="text-xl font-black text-gray-900 mb-6">Send us a Message</h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                  <button onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }} className="mt-6 text-sm text-gray-400 underline">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name *</label>
                      <input required type="text" value={form.name} onChange={onChange("name")} placeholder="Ahmed Hassan" className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={onChange("phone")} placeholder="03001234567" className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input required type="email" value={form.email} onChange={onChange("email")} placeholder="ahmed@email.com" className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                    <select required value={form.subject} onChange={onChange("subject")} className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 bg-white">
                      <option value="">Select a topic</option>
                      <option>Order Status</option>
                      <option>Return / Exchange</option>
                      <option>Product Inquiry</option>
                      <option>Size Help</option>
                      <option>Wholesale Inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                    <textarea required value={form.message} onChange={onChange("message")} rows={5} placeholder="How can we help you?" className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 resize-none" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-black text-white py-4  font-bold hover:bg-gray-800 transition-colors disabled:opacity-70 flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
