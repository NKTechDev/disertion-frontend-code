import { useState } from "react";
import { UploadCloud, Mail, MessageSquare, ChevronDown } from "lucide-react";

export default function Dissertation() {
  const [step, setStep] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    service: "",
    files: [],
    links: "",
    description: "",
    deadline: "",
    emailOrPhone: "",
    code: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "files") {
      const newFiles = Array.from(files);
      setFormData((prev) => {
        const combinedFiles = [...prev.files, ...newFiles].slice(0, 10);
        return { ...prev, files: combinedFiles };
      });


    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = () => {
    console.log("Submitted data:", formData);
    alert("Instructions sent! You'll be contacted soon.");
  };

  const services = [
    "Dissertation Writing",
    "Proofreading & Editing",
    "Free Survey Response & Data",
  ];

  return (
    <div id="form" className="min-h-screen flex flex-col items-center px-4 py-8 text-white">
      <h1 className="text-3xl font-bold text-center text-white mb-6">
        Dissertation Help Services
      </h1>

      <div className="w-full max-w-2xl bg-green-950 bg-opacity-80 shadow-xl rounded-xl p-6 space-y-6 text-white">
        {step === 1 && (
          <div className="space-y-5">
            {/* Custom Service Dropdown */}
            <div className="relative">
              <label className="block font-semibold mb-1">
                What dissertation help do you need?
              </label>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full flex justify-between items-center bg-green-900 border border-green-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-green-400"
              >
                {formData.service || "Select Service"}
                <ChevronDown className="w-5 h-5" />
              </button>
              {dropdownOpen && (
                <ul className="absolute w-full mt-1 bg-green-900 border border-green-600 rounded-lg shadow z-10">
                  {services.map((service) => (
                    <li
                      key={service}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, service }));
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-green-800 cursor-pointer"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* File Upload */}
            <div>
              <label className="block font-semibold mb-2">Upload your documents</label>
              <div className="relative w-full border-2 border-dashed border-green-600 bg-green-900 p-6 rounded-lg hover:border-green-400 transition">
                <div className="flex flex-col items-center text-green-300">
                  <UploadCloud className="w-8 h-8 mb-2 text-green-400" />
                  <p className="text-sm">Drag & drop or click to upload</p>
                  <p className="text-xs mt-1 text-green-500">
                    Accepted: | Max 10 files
                  </p>
                </div>
                <input
                  type="file"
                  name="files"
                  multiple
                  onChange={handleChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {formData.files.length > 0 && (
                <>
                  <p className="text-sm text-green-400 mt-2">
                    {formData.files.length} of 10 files selected
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-green-200 list-disc pl-5">
                    {formData.files.map((file, index) => (
                      <li key={index}>{file.name}</li>
                    ))}
                  </ul>
                </>
              )}

            </div>

            <div>
              <label className="block font-semibold mb-1">Links (if any)</label>
              <input
                name="links"
                value={formData.links}
                onChange={handleChange}
                className="w-full bg-green-900 border border-green-600 rounded-lg p-2 focus:ring-2 focus:ring-green-400 text-white"
                placeholder="Paste any useful links here"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Describe what you need</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-green-900 border border-green-600 rounded-lg p-2 focus:ring-2 focus:ring-green-400 text-white"
                rows={4}
                placeholder="Write a brief about what you want..."
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">When do you need the work?</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full bg-green-900 border border-green-600 rounded-lg p-2 focus:ring-2 focus:ring-green-400 text-white"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-white mb-4">Sign Up</h2>

            <input
              placeholder="Email or Phone"
              name="emailOrPhone"
              value={formData.emailOrPhone}
              onChange={handleChange}
              className="w-full bg-green-900 border border-green-600 rounded-lg p-2 focus:ring-2 focus:ring-green-400 text-white"
            />

            <input
              placeholder="Verification Code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              className="w-full bg-green-900 border border-green-600 rounded-lg p-2 focus:ring-2 focus:ring-green-400 text-white"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition font-semibold"
            >
              Send Instructions
            </button>

            <div className="text-center mt-6 space-y-2">
              <p className="text-sm text-green-300">
                You'll receive payment instructions after review.
              </p>
              <button className="w-full border border-green-500 text-green-100 py-2 rounded-lg hover:bg-green-800 transition">
                Pay Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Support Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end space-y-3 z-50">
        <a
          href="mailto:support@example.com"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-green-950 text-green-200 border border-green-400 shadow hover:bg-green-800 transition"
          aria-label="Email Support"
        >
          <Mail className="w-5 h-5" />
        </a>
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
          aria-label="WhatsApp Chat"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
