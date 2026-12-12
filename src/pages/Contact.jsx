
import { Phone, Mail, MapPin, Clock, MessageCircle, CalendarDays } from "lucide-react";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { PageHero } from "../components/Ui";
import { brand } from "../data";

export default function Contact() {
  const message = encodeURIComponent(
    "Hi, I would like to know more about Kore Fitness Club."
  );

  const items = [
    {
      icon: Phone,
      title: "Phone",
      value: brand.phone,
      href: `tel:${brand.phone.replace(/\s/g, "")}`
    },
    {
      icon: Mail,
      title: "Email",
      value: brand.email,
      href: `mailto:${brand.email}`
    },
    {
      icon: MapPin,
      title: "Address",
      value: brand.address
    },
    {
      icon: Clock,
      title: "Regular Gym Hours",
      details: [
        { label: "Days", value: "Monday - Friday" },
        { label: "Morning", value: "9:00 AM - 10:30 AM" },
        { label: "Evening", value: "7:00 PM - 8:30 PM" }
      ]
    },
    {
      icon: CalendarDays,
      title: "Senior Women's Classes",
      details: [
        { label: "Days", value: "Friday & Saturday" },
        { label: "Frequency", value: "2 Days a Week" },
        { label: "Friday", value: "5:30 PM - 7:00 PM" },
        { label: "Saturday", value: "4:30 PM - 6:00 PM" },
        { label: "Monthly Fee", value: "Rs. 1,500" },
        { label: "Admission Fee", value: "No Admission Fees" }
      ]
    }
  ];

  return (
    <PageTransition variant="rise">
      <Seo
        title="Contact & Location - Gulshan-e-Maymar, Karachi"
        description="Call, WhatsApp or visit Kore Fitness Club, Shop F-24 Al Zohra Shopping Mall, Gulshan-e-Maymar, Karachi. Female-only gym, Monday to Friday."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact"
        title="Get In Touch"
        text="Questions about memberships or training? We would love to hear from you."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-4">
            {items.map((item) => (
              <article className="card center" key={item.title}>
                <div className="icon">
                  <item.icon size={26} />
                </div>

                <h3>{item.title}</h3>

                {item.details ? (
                  <div className="muted">
                    {item.details.map((detail) => (
                      <p key={detail.label}>
                        <strong>{detail.label}:</strong>{" "}
                        {detail.value}
                      </p>
                    ))}
                  </div>
                ) : item.href ? (
                  <a className="muted-link" href={item.href}>
                    {item.value}
                  </a>
                ) : (
                  <p className="muted">{item.value}</p>
                )}
              </article>
            ))}
          </div>

          <div className="center cta-box">
            <h2>Prefer To Chat?</h2>
            <p className="muted">
              Message us on WhatsApp and we will reply as soon as possible.
            </p>

            <a
              className="btn btn-whatsapp"
              href={`https://wa.me/${brand.whatsapp}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
