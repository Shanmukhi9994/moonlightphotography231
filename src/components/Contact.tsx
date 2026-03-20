import { Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { FaThreads } from 'react-icons/fa6';
import { motion } from 'framer-motion';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = (e.currentTarget.elements.namedItem("name") as HTMLInputElement).value;
    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
    const service = (e.currentTarget.elements.namedItem("service") as HTMLSelectElement).value;
    const message = (e.currentTarget.elements.namedItem("message") as HTMLTextAreaElement).value;

    const whatsappMessage = `Name: ${name}%0AEmail: ${email}%0AService: ${service}%0AMessage: ${message}`;
    const whatsappURL = `https://wa.me/919949912824?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-20 px-6 bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-1000">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-wide text-slate-800 dark:text-white dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-4 transition-all duration-700">Get In Touch</h2>
          <p className="text-slate-600 dark:text-slate-400 font-light tracking-wide transition-colors duration-700">Let's create something beautiful together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut", delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-light tracking-wide text-slate-800 dark:text-white dark:drop-shadow-[0_0_15px_rgba(176,38,255,0.7)] mb-6 transition-all duration-700">Contact Information</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-slate-700 dark:text-neon-purple mt-1 transition-colors duration-700" strokeWidth={1.5} />
                  <div>
                    <p className="text-slate-800 dark:text-white font-light tracking-wide transition-colors duration-700">Email</p>
                    <a href="mailto:moonlightphotography231@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-neon-purple dark:hover:text-neon-purple transition-colors duration-700">
                      moonlightphotography231@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-slate-700 dark:text-neon-purple mt-1 transition-colors duration-700" strokeWidth={1.5} />
                  <div>
                    <p className="text-slate-800 dark:text-white font-light tracking-wide transition-colors duration-700">Phone</p>
                    <a href="tel:+919949912824" className="text-slate-600 dark:text-slate-400 hover:text-neon-purple dark:hover:text-neon-purple transition-colors duration-700">
                      +91 9949912824
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-slate-700 dark:text-neon-purple mt-1 transition-colors duration-700" strokeWidth={1.5} />
                  <div>
                    <p className="text-slate-800 dark:text-white font-light tracking-wide transition-colors duration-700">Location</p>
                    <p className="text-slate-600 dark:text-slate-400 transition-colors duration-700">Vizag, Vijayawada, Hyderabad</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-light tracking-wide text-slate-800 dark:text-white dark:drop-shadow-[0_0_15px_rgba(176,38,255,0.7)] mb-4 transition-all duration-700">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/moonlightphotography231/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 text-white dark:bg-slate-800 dark:text-neon-purple dark:hover:bg-slate-700 rounded-sm flex items-center justify-center hover:bg-slate-700 transition-colors duration-500"
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.5} />
                </a>

                <a
                  href="https://www.threads.com/@moonlightphotography231?xmt=AQF0Q5sjvXQQBtLlkAxqEXE0Cqw5m5ge2Dve2PgqLj96qjw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 text-white dark:bg-slate-800 dark:text-neon-purple dark:hover:bg-slate-700 rounded-sm flex items-center justify-center hover:bg-slate-700 transition-colors duration-500"
                >
                  <FaThreads className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut", delay: 0.5 }}
            className="bg-white dark:bg-slate-900 p-8 rounded-sm shadow-lg transition-colors duration-1000"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-light tracking-wide text-slate-700 dark:text-slate-300 mb-2 transition-colors duration-700">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-sm focus:outline-none focus:border-neon-purple dark:focus:border-neon-purple transition-colors duration-500"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-light tracking-wide text-slate-700 dark:text-slate-300 mb-2 transition-colors duration-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-sm focus:outline-none focus:border-neon-purple dark:focus:border-neon-purple transition-colors duration-500"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-light tracking-wide text-slate-700 dark:text-slate-300 mb-2 transition-colors duration-700">
                  Service Interested In
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-sm focus:outline-none focus:border-neon-purple dark:focus:border-neon-purple transition-colors duration-500"
                  required
                >
                  <option>Wedding Photography</option>
                  <option>Portrait Session</option>
                  <option>Cinematic Photography</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-light tracking-wide text-slate-700 dark:text-slate-300 mb-2 transition-colors duration-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-sm focus:outline-none focus:border-neon-purple dark:focus:border-neon-purple transition-colors duration-500 resize-none"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-slate-800 dark:bg-neon-purple dark:hover:bg-purple-600 text-white px-6 py-3 rounded-sm font-light tracking-wide hover:bg-slate-700 transition-colors duration-500 shadow-md hover:shadow-lg focus:outline-none cursor-pointer"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}