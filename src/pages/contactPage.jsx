
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiMessageCircle,
  FiHeadphones,
} from "react-icons/fi";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      // Frontend demonstration only.
      // Connect this form to your backend or an email service to send messages.
      console.log("Contact form submission:", formData);

      toast.success("Thank you! Your message has been submitted.");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const contactDetails = [
    {
      icon: <FiPhone />,
      title: "Phone Number",
      value: "+94 77 123 4567",
      description: "Call us for product inquiries",
    },
    {
      icon: <FiMail />,
      title: "Email Address",
      value: "support@icomputers.lk",
      description: "Send us your questions anytime",
    },
    {
      icon: <FiMapPin />,
      title: "Our Location",
      value: "Sri Lanka",
      description: "Serving customers islandwide",
    },
    {
      icon: <FiClock />,
      title: "Business Hours",
      value: "Monday - Saturday",
      description: "9:00 AM - 6:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary px-6 py-20 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
            <FiMessageCircle className="text-accent" />
            We'd Love to Hear From You
          </span>

          <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
            Get in <span className="text-accent">Touch</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-white/70 md:text-lg">
            Have questions about our products or need assistance?
            Our team is ready to help you find the perfect technology.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
            Contact Information
          </p>

          <h2 className="text-3xl font-extrabold text-secondary md:text-4xl">
            We're Here to Help
          </h2>

          <p className="mt-4 text-gray-500">
            Choose the easiest way to contact our team.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-2xl text-accent transition group-hover:bg-accent group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="mb-2 text-lg font-bold text-secondary">
                {item.title}
              </h3>

              <p className="mb-2 font-semibold text-accent">
                {item.value}
              </p>

              <p className="text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-primary/50 px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">

          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
              Send Us a Message
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-secondary md:text-5xl">
              Let's Start a
              <span className="text-accent"> Conversation</span>
            </h2>

            <p className="mb-8 max-w-lg leading-7 text-gray-600">
              Whether you're looking for a new laptop, computer accessories,
              product recommendations, or after-sales support, we're happy
              to assist you.
            </p>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-xl text-white">
                <FiHeadphones />
              </div>

              <div>
                <h3 className="font-bold text-secondary">
                  Customer Support
                </h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Our team is ready to help with your questions and
                  product-related inquiries.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl bg-white p-7 shadow-xl md:p-10">
            <h3 className="mb-2 text-2xl font-bold text-secondary">
              Send a Message
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Fill out the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-secondary">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-secondary">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-secondary">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-secondary">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent px-6 py-4 font-bold text-white shadow-lg shadow-accent/20 transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Send Message"}
                <FiSend />
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-secondary px-8 py-12 text-center text-white md:px-16">
          <h2 className="mb-4 text-3xl font-extrabold">
            Need Help Choosing a Product?
          </h2>

          <p className="mb-8 text-white/70">
            Explore our collection of laptops, desktops, and computer accessories.
          </p>

          <a
            href="/product"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3 font-bold text-white transition hover:bg-white hover:text-secondary"
          >
            Explore Products
          </a>
        </div>
      </section>

    </div>
  );
}
