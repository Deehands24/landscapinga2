import Link from 'next/link';
import { categories } from '@/data/categories';
import PageHeader from '@/components/PageHeader';
import Logo from '@/components/Logo';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen gradient-subtle">
      <PageHeader
        navLinks={[
          { href: '/', label: 'Home' },
          { href: '/categories', label: 'Categories', active: true },
          { href: '/blog', label: 'Blog' },
          { href: '/articles', label: 'Resources' }
        ]}
      />

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-forest-green mb-4">
            Landscaping Services
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Browse our complete directory of landscaping services available in Ann Arbor.
            Find the perfect landscaping contractor for your specific project needs.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 p-8 border border-gray-200 hover:border-forest-green transform hover:-translate-y-2 group"
              >
                <h3 className="text-2xl font-bold text-forest-green mb-3">
                  {category.name}
                </h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  {category.description}
                </p>
                <span className="inline-flex items-center mt-6 text-forest-green font-semibold group-hover:text-forest-green">
                  View Landscapers
                  <svg
                    className="w-5 h-5 ml-1 transform group-hover:translate-x-2 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-forest-green mt-12 border-t-4 border-amber">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber mb-4">
            Are You a Landscaper?
          </h2>
          <p className="text-xl text-white mb-8">
            Join Ann Arbor&apos;s premier landscaping directory and grow your business
            with quality leads from local customers.
          </p>
          <Link
            href="/for-landscapers"
            className="inline-block bg-amber text-forest-green font-bold px-8 py-4 rounded-lg hover:bg-yellow-400 transition-colors text-lg shadow-lg"
          >
            Learn More About Listing Your Business
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest-green border-t-4 border-amber text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-amber mb-2">LandscapingA2</h3>
            <p className="text-gray-300 mt-4">
              Ann Arbor&apos;s trusted directory for finding professional landscaping
              contractors.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-amber">For Customers</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/listings" className="hover:text-amber transition-colors">
                  Find a Landscaper
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-amber transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-amber transition-colors">
                  Helpful Resources
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-amber">For Landscapers</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/for-landscapers" className="hover:text-amber transition-colors">
                  List Your Business
                </Link>
              </li>
              <li>
                <Link href="/for-landscapers#pricing" className="hover:text-amber transition-colors">
                  Pricing Plans
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; 2025 LandscapingA2.com. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
