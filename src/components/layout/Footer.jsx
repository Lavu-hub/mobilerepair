import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-4 text-sm">
        <div>
          <h3 className="text-base font-semibold mb-1">Contact Us</h3>
          <p>123 Phone Repair Street</p>
          <p>+91 98765 43210</p>
          <p>support@phonerepairstore.com</p>
        </div>
        <div className="text-gray-400 md:text-right">
          © {new Date().getFullYear()} Phone Repair Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
