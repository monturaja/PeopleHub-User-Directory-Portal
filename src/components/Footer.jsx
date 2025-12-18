export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-bold text-white">
              People<span className="text-indigo-500">Hub</span>
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              A modern user directory built with React, Tailwind CSS & Random
              User API.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Users</li>
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Documentation</li>
              <li className="hover:text-white cursor-pointer">API Guide</li>
              <li className="hover:text-white cursor-pointer">Support</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe for latest updates
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-3 py-2 rounded-md text-sm text-gray-800 focus:outline-none"
              />
              <button className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
                Send
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © copyright {new Date().getFullYear()} PeopleHub. All rights reserved
          By Montu Raja.
        </div>
      </div>
    </footer>
  );
}
