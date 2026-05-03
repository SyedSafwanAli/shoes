import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheckIcon, HandshakeIcon, HeartIcon } from "../components/Icons";

const team = [
  { name: "Hassan Ahmed", role: "Founder & CEO", initials: "HA" },
  { name: "Fatima Malik", role: "Head of Curation", initials: "FM" },
  { name: "Usman Khan", role: "Operations Lead", initials: "UK" },
];

const stats = [
  { value: "10,000+", label: "Happy Customers" },
  { value: "500+", label: "Shoe Styles" },
  { value: "4.9★", label: "Average Rating" },
  { value: "2020", label: "Founded" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About SoleStep | Pakistan's Premium Shoe Store</title>
        <meta name="description" content="Learn about SoleStep — Pakistan's most trusted premium shoe store. Our story, mission, and commitment to authentic footwear." />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-black text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Our Story
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mb-6 leading-tight">
              We Live and Breathe
              <br />
              <span className="text-gray-400">Premium Footwear</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
              Born in Karachi, built for Pakistan. SoleStep is the country's most trusted destination for authentic, premium footwear at honest prices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl font-black text-gray-900 mb-1">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black text-gray-900 mb-5">How It All Started</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                It started with frustration. Our founder Hassan Ahmed was tired of overpaying for shoes at local markets, only to receive fakes. He wanted what every Pakistani deserves — access to genuine, premium footwear at fair prices.
              </p>
              <p>
                In 2020, from a small apartment in Karachi, SoleStep was born. We started with just 20 pairs of authentic Nike sneakers, sold through Instagram. The response was overwhelming.
              </p>
              <p>
                Today, we ship over 1,000 pairs every month across Pakistan. We've built relationships with authorized distributors of the world's top brands — Nike, Adidas, Jordan, New Balance, and more — so you get 100% authentic shoes, every single time.
              </p>
              <p>
                Our mission is simple: <span className="font-semibold text-gray-900">make premium footwear accessible to every Pakistani.</span>
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square  overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80"
                alt="Our story"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-black text-white  p-5 shadow-2xl">
              <p className="text-2xl font-black">2020</p>
              <p className="text-gray-400 text-xs">Founded in Karachi</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 my-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-gray-900 text-center mb-10">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { Icon: ShieldCheckIcon, title: "Authenticity", desc: "We only sell 100% genuine shoes. Every product is verified before it reaches you." },
              { Icon: HandshakeIcon, title: "Trust", desc: "We've built our reputation on honesty. No hidden fees, no surprises." },
              { Icon: HeartIcon, title: "Community", desc: "We give back to the sneaker community through events, giveaways, and exclusive drops." },
            ].map((v) => (
              <div key={v.title} className="bg-white p-6 border border-gray-100 text-center">
                <v.Icon className="w-10 h-10 mx-auto mb-4 text-gray-800" />
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-3xl font-black text-gray-900 text-center mb-10">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center text-white text-2xl font-black mx-auto mb-4">
                {member.initials}
              </div>
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 mb-10">
        <div className="bg-black  p-10 sm:p-16 text-center text-white">
          <h2 className="text-3xl font-black mb-3">Ready to step up?</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Browse our collection and find your perfect pair. Cash on delivery available nationwide.</p>
          <Link to="/shop" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors inline-block">
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
}
