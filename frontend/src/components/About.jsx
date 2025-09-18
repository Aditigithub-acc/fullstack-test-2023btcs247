function About() {
  return (
    <section id="about" className="py-20 bg-gray-600">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                 Book your appointment online and get instant confirmation.<span className="text-purple-400">Schedule Instantly</span>
              </h2>       
              <p className="text-gray-400 text-lg mb-8">
                 Choose your preferred time slot and doctor
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Book Now
                </button>
                <button className="border border-gray-600 px-6 py-3 rounded-lg font-medium hover:border-purple-400 transition-colors">
                  Expert Solutions
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black border border-gray-800 p-6 rounded-lg">
                       <div className="text-3xl font-bold text-purple-400 mb-2">99%</div>
                       <div className="text-gray-400">Hygenic services</div>
                     </div>
                     <div className="bg-black border border-gray-800 p-6 rounded-lg">
                       <div className="text-3xl font-bold text-orange-400 mb-2">24/7</div>
                       <div className="text-gray-400">Emergency Services</div>
                     </div>
                     <div className="bg-black border border-gray-800 p-6 rounded-lg">
                       <div className="text-3xl font-bold text-purple-400 mb-2">500+</div>
                       <div className="text-gray-400">Experts solution Available</div>
                     </div>
                     <div className="bg-black border border-gray-800 p-6 rounded-lg">
                       <div className="text-3xl font-bold text-orange-400 mb-2">10x</div>
                       <div className="text-gray-400">Response</div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </section>
)
}
    
export default About