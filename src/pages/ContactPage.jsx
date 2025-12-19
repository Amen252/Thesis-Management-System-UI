import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold text-emerald-600 tracking-widest uppercase">
            Contact
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
            Get in Touch With Us
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            For academic inquiries, system support, or institutional partnerships,
            feel free to contact us.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="pb-32">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-xl">

            {/* LEFT PANEL */}
            <div className="bg-gradient-to-br from-emerald-600 to-green-500 p-10 lg:p-14 text-white">
              <h3 className="text-3xl font-extrabold mb-6">
                Contact Information
              </h3>

              <p className="text-emerald-100 mb-10">
                Reach out to us for academic collaboration,
                technical support, or system inquiries.
              </p>

              <div className="space-y-6">
                <InfoRow
                  icon={Mail}
                  label="Email"
                  value="info@thesisms.edu"
                />
                <InfoRow
                  icon={Phone}
                  label="Phone"
                  value="+252 61 000 0000"
                />
                <InfoRow
                  icon={MapPin}
                  label="Location"
                  value="Mogadishu, Somalia"
                />
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="bg-white p-10 lg:p-14">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h3>

              <form className="space-y-5">
                <Input placeholder="Your Name" />
                <Input type="email" placeholder="Your Email" />
                <Textarea placeholder="Your Message" />

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

/* ---------- Helpers ---------- */

function InfoRow(props) {
  const Icon = props.icon;
  const label = props.label;
  const value = props.value;

  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>

      <div>
        <p className="text-sm text-emerald-100">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}

function Input(props) {
  return (
    <input
      type={props.type || "text"}
      placeholder={props.placeholder}
      className="w-full px-4 py-3 rounded-xl border border-gray-300
                 focus:outline-none focus:ring-2 focus:ring-emerald-500"
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      rows="4"
      placeholder={props.placeholder}
      className="w-full px-4 py-3 rounded-xl border border-gray-300
                 focus:outline-none focus:ring-2 focus:ring-emerald-500"
    />
  );
}
