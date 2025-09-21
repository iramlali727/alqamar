import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">About Us</h2>
      <p className="text-gray-700">
        Our sanitary shop has been serving the community with reliable plumbing
        and bathroom products for many years.
      </p>
      <Image
        src="/mix.webp"
        alt="About sanitary shop"
        width={500}
        height={240}
        className="rounded shadow"
      />
    </section>
  );
}
