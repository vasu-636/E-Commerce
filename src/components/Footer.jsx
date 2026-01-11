export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-accent font-bold text-lg mb-3">Mantu Store</h3>
          <p>Your trusted online shopping destination.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li>About</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Customer Service</h4>
          <ul className="space-y-2">
            <li>Help Center</li>
            <li>Returns</li>
            <li>Shipping</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p>📍 123 Store Street</p>
          <p>📞 (555) 123-4567</p>
        </div>
      </div>

      <div className="text-center mt-10 text-sm">
        © 2025 Mantu Store. All rights reserved.
      </div>
    </footer>
  )
}
