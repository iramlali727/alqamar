import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Welcome to Sanitary Shop</h2>
      <p className="text-gray-700">
        We provide quality sanitary items like faucets, pipes, fittings, and
        tiles.
      </p>
      <Image
        src="/sanitary.jpeg"
        alt="Sanitary shop home"
        width={500}
        height={241}
        className="rounded shadow"
      />
    </section>
  );
}
