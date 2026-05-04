import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Package, ShoppingCart, ClipboardList, LifeBuoy, Zap, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFD400] relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-white/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-black/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[100px]"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/30 backdrop-blur-xl border-b border-white/30 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo_transparent.svg" alt="SolventZ Logo" className="h-14" />
            {/* <span className="font-bold text-xl text-[#111111]">SolventZ</span> */}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
              Dashboard
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-all shadow-lg hover:shadow-xl"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-[#111111] leading-tight">
                  Manage Solar <span className="text-white drop-shadow-sm">Effortlessly</span>
                </h1>
                <p className="mt-6 text-xl text-[#111111]/80 leading-relaxed max-w-lg">
                  The ultimate command center for SolventZ. Streamline your operations, track growth, and support customers from one beautiful dashboard.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-900 transition-all hover:shadow-2xl hover:scale-105 active:scale-95">
                  Open Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="px-8 py-4 border-2 border-black/10 bg-white/20 backdrop-blur-md text-[#111111] rounded-xl font-bold hover:bg-white/40 transition-all">
                  Documentation
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-10 border-t border-black/10">
                <div>
                  <div className="text-4xl font-black text-[#111111]">9</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]/60 mt-1">Pages</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#111111]">11</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]/60 mt-1">Endpoints</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#111111]">100%</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]/60 mt-1">Type Safe</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-white/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-10 border border-white/50">

                <div className="space-y-6">
                  {/* Dashboard Preview Cards */}
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">₨ 2.5M</div>
                      <div className="text-sm text-gray-600">Total Revenue</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white">
                      <ShoppingCart className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">342</div>
                      <div className="text-sm text-gray-600">Orders This Month</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-white">
                      <ClipboardList className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">28</div>
                      <div className="text-sm text-gray-600">Pending Surveys</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Powerful Features</h2>
            <p className="mt-4 text-xl text-gray-600">Everything you need to manage your solar business</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Product Management</h3>
              <p className="text-gray-600">Create, edit, and manage your solar products with ease. Track inventory and control stock levels.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Tracking</h3>
              <p className="text-gray-600">Monitor all customer orders in real-time. Update statuses and manage payments effortlessly.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Survey Management</h3>
              <p className="text-gray-600">Handle project surveys and generate quotes. Schedule appointments and track completion status.</p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <LifeBuoy className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Support Tickets</h3>
              <p className="text-gray-600">Manage customer support tickets, track resolution progress, and improve service quality.</p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
              <p className="text-gray-600">View comprehensive metrics and KPIs. Track revenue, orders, and business growth in real-time.</p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Filters</h3>
              <p className="text-gray-600">Powerful search and filtering across all pages. Find exactly what you need in seconds.</p>
            </div>

            {/* Feature 7 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">User Management</h3>
              <p className="text-gray-600">Built-in role-based access control. Secure your admin panel with user authentication.</p>
            </div>

            {/* Feature 8 */}
            <div className="p-8 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 hover:bg-white/50 transition-all hover:scale-105 group cursor-pointer shadow-lg">
              <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <ArrowRight className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Responsive Design</h3>
              <p className="text-gray-600">Works perfectly on desktop, tablet, and mobile devices. Manage your business anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Complete Modules</h2>
            <p className="mt-4 text-xl text-gray-600">Everything organized and accessible from one dashboard</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Module Cards */}
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-8 border border-white/40 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                  <Package className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Products</h3>
                  <p className="text-gray-600 mb-4">Full CRUD operations for managing your solar product catalog with advanced filtering.</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">List View</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Search</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Create/Edit</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Orders</h3>
                  <p className="text-gray-600 mb-4">Track customer orders with detailed views, status updates, and payment management.</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Pagination</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Filters</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Status Update</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <ClipboardList className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Surveys</h3>
                  <p className="text-gray-600 mb-4">Manage project surveys, generate quotes, and track survey request lifecycle.</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Timeline</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Quote Builder</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Status Tracking</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <LifeBuoy className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Support</h3>
                  <p className="text-gray-600 mb-4">Handle customer support tickets with categorization, assignment, and resolution tracking.</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Categories</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Assignment</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Notes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-black rounded-[2rem] p-16 text-center text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FFD400]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h2 className="text-5xl font-black mb-6 relative z-10">Power Up Your Business</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto relative z-10">
              Everything is already set up and ready to use. Access your dashboard now and start managing your solar business.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-[#FFD400] text-black rounded-xl font-bold hover:bg-[#E6BE00] transition-all hover:scale-105 active:scale-95 shadow-xl"
              >
                Open Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.svg" alt="SolventZ Logo" className="h-16" />
                <span className="font-bold text-[#FFD400]"> Admin</span>
              </div>
              <p className="text-sm">Your complete solar business management platform.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Modules</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Orders</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Surveys</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm">
              <p>&copy; 2026 Solvent. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
