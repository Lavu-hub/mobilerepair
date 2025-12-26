import React from "react";

/**
 * AdminNewJobForm - Form for creating new job cards
 * Used by admin to quickly register incoming repair requests
 */
export default function AdminNewJobForm({ form, creating, onChange, onSubmit }) {
  // Form field configuration for DRY principle
  const fields = [
    {
      id: "customerName",
      label: "Customer name",
      type: "text",
      placeholder: "Rahul Kumar",
      required: true,
      fullWidth: false,
    },
    {
      id: "phoneNumber",
      label: "Phone number",
      type: "tel",
      placeholder: "9876543210",
      required: true,
      fullWidth: false,
    },
    {
      id: "alternateNumber",
      label: "Alternate number",
      type: "tel",
      placeholder: "optional",
      required: false,
      fullWidth: false,
    },
    {
      id: "phoneBrand",
      label: "Phone brand",
      type: "text",
      placeholder: "Samsung",
      required: true,
      fullWidth: false,
    },
    {
      id: "phoneModel",
      label: "Phone model",
      type: "text",
      placeholder: "Galaxy S23",
      required: true,
      fullWidth: false,
    },
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6 mb-6">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">New job card</h2>
        <p className="text-sm text-slate-600 mt-1">
          Quick intake form when a customer hands over a device for repair.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Grid: Customer details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.slice(0, 5).map((field) => (
            <div key={field.id} className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              <input
                type={field.type}
                value={form[field.id] || ""}
                onChange={(e) =>
                  onChange({ [field.id]: e.target.value })
                }
                required={field.required}
                placeholder={field.placeholder}
                disabled={creating}
                className="px-3 py-2 border border-slate-300 rounded-lg text-slate-900 
                  placeholder-slate-400 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                  disabled:bg-slate-100 disabled:cursor-not-allowed"
              />
            </div>
          ))}
        </div>

        {/* Full width: Problem description */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">
            Problem description
            <span className="text-red-500 ml-1">*</span>
          </label>
          <textarea
            rows={3}
            value={form.problemDescription || ""}
            onChange={(e) =>
              onChange({ problemDescription: e.target.value })
            }
            required
            placeholder="Screen broken, battery drain issue, etc."
            disabled={creating}
            className="px-3 py-2 border border-slate-300 rounded-lg text-slate-900
              placeholder-slate-400 transition-colors resize-none
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
        </div>

        {/* Submit button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={creating}
            className="px-6 py-2 bg-emerald-600 text-white text-sm font-semibold 
              rounded-lg shadow-sm hover:bg-emerald-700 transition-colors
              disabled:bg-slate-400 disabled:cursor-not-allowed
              focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {creating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating...
              </span>
            ) : (
              "Create job card"
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
