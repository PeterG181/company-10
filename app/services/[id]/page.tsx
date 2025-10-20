type Props = {
  params: { id: string };
};

const serviceDetails: Record<string, string> = {
  webdev: "We create responsive and high-performance websites using modern frameworks.",
  cloud: "Our cloud experts help you migrate and scale efficiently.",
  ai: "We implement AI solutions to automate and optimize your business.",
};

export default function ServiceDetail({ params }: Props) {
  const detail = serviceDetails[params.id];

  if (!detail) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Service Not Found</h1>
      </div>
    );
  }

  return (
    <section className="max-w-2xl mx-auto text-center py-10">
      <h2 className="text-3xl font-bold mb-4">
        {params.id.toUpperCase()} Service
      </h2>
      <p>{detail}</p>
    </section>
  );
}
