import { CheckCircle2, Clock, Mail, MapPin, PackageCheck, Phone, ShieldCheck, Sparkles, Truck, Users } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "First Aid Programs",
    text: "Cabinet service, refills, workplace first aid supplies, and dependable restocking support for your facility.",
  },
  {
    icon: PackageCheck,
    title: "Safety Supplies",
    text: "Gloves, eye protection, PPE, spill response, signage, and everyday safety products to support your team.",
  },
  {
    icon: Sparkles,
    title: "Janitorial Supplies",
    text: "Cleaning chemicals, paper products, trash liners, facility supplies, and products that help keep workplaces clean.",
  },
];

const reasons = [
  "Michigan owned and operated",
  "20 years of industry experience",
  "Responsive, relationship-based service",
  "First aid, safety, and janitorial support from one supplier",
  "Reliable restocking and product guidance",
  "Built for offices, shops, plants, warehouses, and commercial facilities",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glvNavy text-lg font-black text-white shadow-soft">GLV</div>
            <div>
              <p className="text-xl font-black tracking-tight text-glvNavy">GLV Solutions</p>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-glvRed">First Aid • Safety • Janitorial</p>
            </div>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-bold text-slate-700 md:flex">
            <a className="hover:text-glvBlue" href="#about">About</a>
            <a className="hover:text-glvBlue" href="#services">Services</a>
            <a className="hover:text-glvBlue" href="#why">Why GLV</a>
            <a className="hover:text-glvBlue" href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full bg-glvRed px-5 py-3 text-sm font-black text-white shadow-lg transition hover:bg-red-800">Request Quote</a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-glvNavy hero-grid">
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-glvRed via-white to-glvBlue" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white">
              <MapPin className="h-4 w-4" /> Michigan Owned & Operated
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.04] tracking-tight text-white md:text-7xl">
              Workplace supply service that shows up when it matters.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              GLV Solutions provides first aid, safety, and janitorial supply solutions for Michigan businesses. With 20 years of experience, we help your workplace stay stocked, prepared, and operating with confidence.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="rounded-full bg-white px-8 py-4 text-center font-black text-glvNavy shadow-xl transition hover:bg-slate-100">Request Service</a>
              <a href="#services" className="rounded-full border border-white px-8 py-4 text-center font-black text-white transition hover:bg-white hover:text-glvNavy">Explore Services</a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-2xl">
            <div className="rounded-[1.5rem] border-4 border-glvBlue p-7">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-glvRed">Built Around Service</p>
              <h2 className="mt-3 text-3xl font-black text-glvNavy">One supplier for the essentials your team depends on.</h2>
              <div className="mt-7 space-y-4">
                {["First aid cabinets and refills", "Safety products and PPE", "Janitorial and facility supplies", "Local support and dependable follow-up"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-glvRed" />
                    <p className="font-semibold leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-3xl font-black text-glvBlue">20+</p>
                  <p className="text-sm font-bold text-slate-600">Years Experience</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-3xl font-black text-glvBlue">MI</p>
                  <p className="text-sm font-bold text-slate-600">Locally Operated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <p className="font-black uppercase tracking-[0.24em] text-glvRed">About Us</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-glvNavy md:text-5xl">A customer-service-first supply partner.</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-slate-700">
            <p>
              GLV Solutions was built on a simple belief: businesses deserve a supplier that communicates clearly, follows through, and treats every customer relationship with care. We do more than provide products. We help customers stay prepared, stocked, and supported.
            </p>
            <p>
              As a Michigan owned and operated company with 20 years of experience, we understand the importance of dependable service. Whether you need first aid restocking, safety supplies, or janitorial products, our team is focused on making the process simple and reliable.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-black uppercase tracking-[0.24em] text-glvRed">Services</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-glvNavy md:text-5xl">Practical supply solutions for busy workplaces.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-[2rem] bg-white p-8 shadow-soft transition hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-glvNavy text-white"><Icon className="h-7 w-7" /></div>
                  <h3 className="mt-6 text-2xl font-black text-glvNavy">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-black uppercase tracking-[0.24em] text-glvRed">Why GLV</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-glvNavy md:text-5xl">Local service. Dependable products. Better communication.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              We help businesses reduce supply headaches by combining product knowledge with responsive service. Our team works to understand your facility, your usage, and your expectations so your essential items are available when needed.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <CheckCircle2 className="h-6 w-6 text-glvRed" />
                <p className="mt-3 font-black leading-7 text-glvNavy">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-glvBlue px-5 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <div className="flex gap-4 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15"><Truck className="h-8 w-8 flex-none" /><div><h3 className="font-black">Reliable Restocking</h3><p className="mt-1 text-blue-50">Keep your workplace supplied without constantly checking inventory.</p></div></div>
          <div className="flex gap-4 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15"><Users className="h-8 w-8 flex-none" /><div><h3 className="font-black">Relationship Focused</h3><p className="mt-1 text-blue-50">Service based on trust, follow-up, and long-term support.</p></div></div>
          <div className="flex gap-4 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15"><Clock className="h-8 w-8 flex-none" /><div><h3 className="font-black">Experienced Team</h3><p className="mt-1 text-blue-50">20 years of practical supply experience for real workplaces.</p></div></div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 rounded-[2rem] bg-slate-50 p-7 shadow-soft lg:grid-cols-[.9fr_1.1fr] lg:p-12">
          <div>
            <p className="font-black uppercase tracking-[0.24em] text-glvRed">Contact</p>
            <h2 className="mt-3 text-4xl font-black text-glvNavy">Ready to improve your supply program?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">Reach out to GLV Solutions to discuss first aid, safety, and janitorial supply support for your business.</p>
            <div className="mt-8 space-y-4 font-bold text-slate-700">
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-glvRed" /> Add phone number here</p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-glvRed" /> Add email address here</p>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-glvRed" /> Serving Michigan businesses</p>
            </div>
          </div>
          <form className="grid gap-4 rounded-[1.5rem] bg-white p-6 shadow-sm">
            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-glvBlue" placeholder="Name" />
            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-glvBlue" placeholder="Company" />
            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-glvBlue" placeholder="Email or Phone" />
            <textarea className="min-h-32 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-glvBlue" placeholder="How can GLV Solutions help?" />
            <button className="rounded-full bg-glvRed px-6 py-4 font-black text-white transition hover:bg-red-800" type="button">Submit Request</button>
            <p className="text-xs leading-5 text-slate-500">Note: connect this form to Formspree, Netlify Forms, HubSpot, or another form service before publishing.</p>
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm font-bold text-slate-600 md:flex-row">
          <p>© 2026 GLV Solutions. All rights reserved.</p>
          <p>First Aid • Safety • Janitorial Supplies • Michigan Owned & Operated</p>
        </div>
      </footer>
    </main>
  );
}
