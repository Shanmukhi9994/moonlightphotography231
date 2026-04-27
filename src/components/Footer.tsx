import logo from '../pics/icon.jpg'; 
export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-12 px-6 transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                 src={logo}
                alt="Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-light tracking-wide">moonlightphotography231</span>
            </div>
            <p className="text-gray-400 font-light tracking-wide text-sm leading-relaxed">
              Capturing life's beautiful moments with passion and creativity. Professional photography services for all occasions.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-light tracking-wide mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400 font-light tracking-wide">
              <li>Wedding Photography</li>
              <li>Portrait Sessions</li>
              <li>Cinematic Photography</li>
              <li>Event Coverage</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
  <p className="text-gray-400 text-sm font-light tracking-wide">
    Developed by{" "}
    <a 
      href="https://instagram.com/shannu_webdesigner" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-pink-500 hover:text-pink-400 underline"
    >
      @shannu_webdesigner
    </a>{" "}
    | Contact 9347639994
  </p>
</div>
      </div>
    </footer>
  );
}