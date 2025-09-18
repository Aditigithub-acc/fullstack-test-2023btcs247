
import Hero from "./components/Hero"
import About from "./components/About"
import ContactForm from "./components/ContactForm"
import { ToastContainer } from "react-toastify"
import Header from "./components/header"
import Footer from "./components/footer"
import Services from "./components/Services"


function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Quick response from here</h2>
              <p className="text-gray-400 text-lg">Book your slot in advance</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  )
}

export default App