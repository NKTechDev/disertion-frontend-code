export default function HowItWorks() {
    return (
      <section id="how-it-works" className="py-12 bg-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10">
          How it works
        </h2>
  
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <span className="text-yellow-400 text-5xl font-bold">1</span>
            <p className="text-gray-700 mt-2 text-base font-medium">Place your request</p>
          </div>
  
          {/* Divider */}
          <div className="hidden md:block w-24 h-px bg-yellow-300"></div>
  
          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <span className="text-yellow-400 text-5xl font-bold">2</span>
            <p className="text-gray-700 mt-2 text-base font-medium">Get qualified help</p>
          </div>
  
          {/* Divider */}
          <div className="hidden md:block w-24 h-px bg-yellow-300"></div>
  
          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <span className="text-sky-400 text-5xl font-bold">3</span>
            <p className="text-gray-700 mt-2 text-base font-medium">Enjoy the results</p>
          </div>
        </div>
      </section>
    );
  }
  