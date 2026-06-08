import React from 'react';

export default function Footer() {
  return (
    <section className="flex min-h-[100dvh] w-full items-center justify-center bg-[#f7f8f9] px-4 py-8 sm:px-6 lg:px-12">
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Grid Layout:
          - Mobile (320px+): 2 columns (About Us spans full, links split)
          - Tablet (768px+): 5 columns for perfect ratio balance
          - Desktop (1024px+): Gap sizes increase for breathing room
        */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-5 md:gap-x-8 lg:gap-x-12">
          
          {/* About Us Column */}
          <div className="col-span-2 flex flex-col gap-4 pr-0 md:pr-4">
            <h3 className="text-base font-bold text-[#333333] sm:text-lg">
              About us
            </h3>
            <p className="text-xs leading-relaxed text-[#666666] sm:text-[13px] md:text-sm md:leading-[1.6]">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, Lorem Ipsum is simply dummy text of the
              printing and typesetting industry. Lorem Ipsum has been the
              industry's standard dummy text ever since the 1500s,
            </p>
            {/* Social Icons */}
            <div className="mt-2 flex gap-4">
              <a href="#" className="text-[#333333] transition-colors hover:text-black">
                {/* Twitter / X Icon */}
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" className="text-[#333333] transition-colors hover:text-black">
                {/* Facebook Icon */}
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="text-[#333333] transition-colors hover:text-black">
                {/* Instagram Icon */}
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.88z" />
                </svg>
              </a>
              <a href="#" className="text-[#333333] transition-colors hover:text-black">
                {/* GitHub Icon */}
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div className="col-span-1 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-[#444444] sm:text-base">
              Company
            </h3>
            <ul className="flex flex-col gap-3 text-xs text-[#666666] sm:text-[13px] md:text-sm">
              <li><a href="#" className="transition-colors hover:text-[#111111]">About Us</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Products</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Blogs</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Community</a></li>
            </ul>
          </div>

          {/* Products Column */}
          <div className="col-span-1 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-[#444444] sm:text-base">
              Products
            </h3>
            <ul className="flex flex-col gap-3 text-xs text-[#666666] sm:text-[13px] md:text-sm">
              <li><a href="#" className="transition-colors hover:text-[#111111]">Exchange</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Buy Crypto</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">NFT</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Crypto payments</a></li>
            </ul>
          </div>

          {/* Help Column */}
          <div className="col-span-1 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-[#444444] sm:text-base">
              Help
            </h3>
            <ul className="flex flex-col gap-3 text-xs text-[#666666] sm:text-[13px] md:text-sm">
              <li><a href="#" className="transition-colors hover:text-[#111111]">Customer Support</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Chat Support</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Terms & Conditions</a></li>
              <li><a href="#" className="transition-colors hover:text-[#111111]">Privacy Policy</a></li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}