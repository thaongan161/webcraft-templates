import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-lg font-bold">WebCraft</h3>
          <p className="text-sm text-gray-600 mt-3">
            Professional website templates and custom solutions for businesses and individuals.
          </p>
        </div>

        {/* Templates */}
        <div>
          <h4 className="font-semibold mb-3">Templates</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/templates">Business Website</Link></li>
            <li><Link href="/templates">Landing Page</Link></li>
            <li><Link href="/templates">Booking Website</Link></li>
            <li><Link href="/templates">Ecommerce</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/custom">Custom Website</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/contact">Consultation</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Email: contact@webcraft.vn</li>
            <li>Phone: +84 123 456 789</li>
            <li>Vietnam</li>
          </ul>
        </div>
      </div>

      <div className="border-t text-center text-sm text-gray-500 py-4">
        © {new Date().getFullYear()} WebCraft. All rights reserved.
      </div>
    </footer>
  );
}
