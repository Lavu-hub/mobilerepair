import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p>📍 123 Phone Repair Street</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@phonerepairstore.com</p>
        </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Phone Repair Store. All Rights Reserved.
      </div>
    </footer>
  );
}
