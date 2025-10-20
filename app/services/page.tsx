import Link from "next/link";

const services = [
  { id: "webdev", name: "Web Development" },
  { id: "cloud", name: "Cloud Solutions" },
  { id: "ai", name: "AI Integration" },
];

export default function Services() {
  return (
    <section className="max-w-2xl mx-auto text-center py-10">
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>
      <ul className="space-y-4">
        {services.map((service) => (
          <li key={service.id}>
            <Link
              href={`/services/${service.id}`}
              className="text-blue-600 hover:underline"
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
