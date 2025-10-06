import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              About Us
            </Link>
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Terms of Service
            </Link>
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Privacy Policy
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Affiliate Program
            </Link>
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Blog
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <Link className="text-sm text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              Shop
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border-light dark:border-border-dark flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-subtle-light dark:text-subtle-dark">
            © 2024 AffiliateHub Pro. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link className="text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46,6.54a4.42,4.42,0,0,0-3.13-1.3H17.8V4.5a2.5,2.5,0,0,0-2.5-2.5h-5A2.5,2.5,0,0,0,7.8,4.5V5.24H6.26A4.42,4.42,0,0,0,3.13,6.54,8.31,8.31,0,0,0,2,11.2a8.13,8.13,0,0,0,1.13,4.66,4.42,4.42,0,0,0,3.13,1.3h1.54v.75a2.5,2.5,0,0,0,2.5,2.5h5a2.5,2.5,0,0,0,2.5-2.5v-.75h1.53a4.42,4.42,0,0,0,3.13-1.3A8.31,8.31,0,0,0,22,11.2,8.13,8.13,0,0,0,22.46,6.54ZM9.3,4.5a1,1,0,0,1,1-1h5a1,1,0,0,1,1,1V8.3H9.3ZM16.3,18a1,1,0,0,1-1,1h-5a1,1,0,0,1-1-1V14.2h7.5Z"></path>
              </svg>
            </Link>
            <Link className="text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22,12c0-5.52-4.48-10-10-10S2,6.48,2,12c0,4.99,3.66,9.13,8.44,9.88V15.5H8.31v-3.5h2.13V9.62c0-2.12,1.26-3.38,3.3-3.38,0.94,0,1.94,0.17,1.94,0.17v3h-1.5c-1.06,0-1.41,0.67-1.41,1.38V12h3.33l-0.53,3.5h-2.8V21.88C18.34,21.13,22,16.99,22,12Z"></path>
              </svg>
            </Link>
            <Link className="text-subtle-light dark:text-subtle-dark hover:text-cta dark:hover:text-cta transition-colors" href="#">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10,10-4.48,10-10S17.52,2,12,2Zm4,10.67c0,0.25-0.12,0.48-0.31,0.64l-4,3.33c-0.35,0.29-0.85,0.08-0.85-0.34V8.33c0-0.42,0.5-0.63,0.85-0.34l4,3.33C15.88,11.52,16,11.75,16,12V12.67Z"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
