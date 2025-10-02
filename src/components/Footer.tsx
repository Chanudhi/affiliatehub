import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <h2 className="text-xl font-bold text-content-light dark:text-content-dark">AffiliateHub Pro</h2>
            </div>
            <p className="text-subtle-light dark:text-subtle-dark text-sm">
              Connect with top brands, publish engaging content, and sell products online.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">Programs</h3>
            <ul className="space-y-2">
              <li><Link href="/affiliates" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Affiliate Program</Link></li>
              <li><Link href="/creators" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Creator Program</Link></li>
              <li><Link href="/stores" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Store Program</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/blog" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Blog</Link></li>
              <li><Link href="/docs" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Documentation</Link></li>
              <li><Link href="/support" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-content-light dark:text-content-dark mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/contact" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Contact</Link></li>
              <li><Link href="/privacy" className="text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border-light dark:border-border-dark mt-8 pt-8 text-center">
          <p className="text-subtle-light dark:text-subtle-dark text-sm">
            &copy; {new Date().getFullYear()} AffiliateHub Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;