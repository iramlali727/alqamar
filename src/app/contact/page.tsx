import Image from "next/image";

export default function ContactPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <p className="text-gray-700">Feel free to reach us:</p>
      <ul className="text-sm text-gray-600 space-y-2">
        <li><strong>Phone:</strong> +92 300 1234570</li>
        <li><strong>Email:</strong> info@sanitaryshop.local</li>
        <li><strong>Address:</strong> 26 Market Road, chiniot</li>
      </ul>
    
    </section>
  );
}
