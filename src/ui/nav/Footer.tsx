
import React from 'react';
import Image from 'next/image';
import { logoIcon } from '@/ui/images/landing-images';

// === Icon Components ===

const IconInstagram = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.0566 7.81994C11.4963 7.81994 7.81593 11.5003 7.81593 16.0606C7.81593 20.6208 11.4963 24.3012 16.0566 24.3012C20.6168 24.3012 24.2972 20.6208 24.2972 16.0606C24.2972 11.5003 20.6168 7.81994 16.0566 7.81994ZM16.0566 21.4164C13.1074 21.4164 10.7008 19.0097 10.7008 16.0606C10.7008 13.1115 13.1074 10.7048 16.0566 10.7048C19.0057 10.7048 21.4124 13.1115 21.4124 16.0606C21.4124 19.0097 19.0057 21.4164 16.0566 21.4164ZM24.6347 5.56191C23.5699 5.56191 22.7101 6.42173 22.7101 7.48646C22.7101 8.55119 23.5699 9.41102 24.6347 9.41102C25.6994 9.41102 26.5592 8.55521 26.5592 7.48646C26.5596 7.23364 26.51 6.98323 26.4134 6.74959C26.3168 6.51595 26.175 6.30366 25.9963 6.12489C25.8175 5.94612 25.6052 5.80437 25.3716 5.70776C25.1379 5.61116 24.8875 5.56159 24.6347 5.56191V5.56191ZM32.12 16.0606C32.12 13.8427 32.14 11.6449 32.0155 9.43111C31.8909 6.85968 31.3043 4.57753 29.424 2.69718C27.5396 0.812802 25.2615 0.230213 22.69 0.105659C20.4722 -0.0188943 18.2744 0.00119509 16.0606 0.00119509C13.8427 0.00119509 11.6449 -0.0188943 9.43111 0.105659C6.85968 0.230213 4.57754 0.81682 2.69718 2.69718C0.812802 4.58155 0.230213 6.85968 0.105659 9.43111C-0.0188943 11.649 0.00119509 13.8467 0.00119509 16.0606C0.00119509 18.2744 -0.0188943 20.4762 0.105659 22.69C0.230213 25.2615 0.81682 27.5436 2.69718 29.424C4.58155 31.3083 6.85968 31.8909 9.43111 32.0155C11.649 32.14 13.8467 32.1199 16.0606 32.1199C18.2784 32.1199 20.4762 32.14 22.69 32.0155C25.2615 31.8909 27.5436 31.3043 29.424 29.424C31.3083 27.5396 31.8909 25.2615 32.0155 22.69C32.1441 20.4762 32.12 18.2784 32.12 16.0606V16.0606ZM28.5842 25.5347C28.2909 26.2659 27.9374 26.8124 27.3708 27.3749C26.8043 27.9414 26.2619 28.2949 25.5307 28.5882C23.4173 29.428 18.399 29.2391 16.0566 29.2391C13.7141 29.2391 8.69182 29.428 6.57843 28.5923C5.84718 28.299 5.30075 27.9454 4.73825 27.3789C4.17173 26.8124 3.81816 26.2699 3.52486 25.5387C2.68914 23.4213 2.87798 18.403 2.87798 16.0606C2.87798 13.7182 2.68914 8.69584 3.52486 6.58244C3.81816 5.85119 4.17173 5.30477 4.73825 4.74227C5.30477 4.17977 5.84718 3.82218 6.57843 3.52887C8.69182 2.69316 13.7141 2.882 16.0566 2.882C18.399 2.882 23.4213 2.69316 25.5347 3.52887C26.2659 3.82218 26.8124 4.17575 27.3749 4.74227C27.9414 5.30878 28.295 5.85119 28.5883 6.58244C29.424 8.69584 29.2351 13.7182 29.2351 16.0606C29.2351 18.403 29.424 23.4213 28.5842 25.5347Z" fill="#99A1AF" />
    </svg>
);

const IconLinkedIn = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M29.5594 0H2.58348C1.15714 0 0 1.15714 0 2.58348V29.5594C0 30.9857 1.15714 32.1429 2.58348 32.1429H29.5594C30.9857 32.1429 32.1429 30.9857 32.1429 29.5594V2.58348C32.1429 1.15714 30.9857 0 29.5594 0V0ZM29.5594 29.5714C11.5674 29.5674 2.57143 29.5634 2.57143 29.5594C2.57545 11.5674 2.57946 2.57143 2.58348 2.57143C20.5754 2.57545 29.5714 2.57946 29.5714 2.58348C29.5674 20.5754 29.5634 29.5714 29.5594 29.5714ZM4.76518 12.0496H9.53438V27.3897H4.76518V12.0496ZM7.15179 9.95223C8.67455 9.95223 9.91607 8.71473 9.91607 7.18795C9.91607 6.82494 9.84457 6.46548 9.70565 6.1301C9.56674 5.79472 9.36312 5.48999 9.10643 5.2333C8.84974 4.97661 8.54501 4.773 8.20963 4.63408C7.87425 4.49516 7.5148 4.42366 7.15179 4.42366C6.78878 4.42366 6.42932 4.49516 6.09394 4.63408C5.75856 4.773 5.45383 4.97661 5.19714 5.2333C4.94045 5.48999 4.73684 5.79472 4.59792 6.1301C4.459 6.46548 4.3875 6.82494 4.3875 7.18795C4.38348 8.71473 5.62098 9.95223 7.15179 9.95223ZM17.2888 19.8C17.2888 17.7991 17.6705 15.8625 20.1496 15.8625C22.5924 15.8625 22.6286 18.1487 22.6286 19.9286V27.3897H27.3938V18.9763C27.3938 14.846 26.5018 11.6679 21.6763 11.6679C19.358 11.6679 17.8031 12.9415 17.1643 14.1469H17.1V12.0496H12.5237V27.3897H17.2888V19.8Z" fill="#99A1AF" />
    </svg>
);

const IconGlobe = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#99A1AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2.5 12H21.5" stroke="#99A1AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="#99A1AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function Footer() {
    const productLinks = ['Features', 'Pricing', 'Security', 'Integrations', 'API Docs', 'Changelog'];
    const companyLinks = ['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact', 'Partners'];
    const legalLinks = ['Privacy', 'Terms', 'GDPR', 'Compliance', 'Security', 'Cookies'];
    const bottomLinks = ['Status', 'Changelog', 'Support', 'Docs'];

    return (
        <footer className="bg-[#151719] text-white py-20 px-10 max-md:px-6 relative">

            <div className="max-w-[1280px] mx-auto relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 gap-16 max-md:gap-10 mb-16">
                    {/* Column 1: Logo and Description */}
                    <div className="flex flex-col gap-6">
                        {/* Logo */}
                        <div className="flex items-center gap-2.5 h-8">
                            <div className="w-6 h-8 relative flex items-center justify-center">
                                <Image
                                    src={logoIcon}
                                    alt="EDC Logo"
                                    width={24}
                                    height={32}
                                    className="w-full h-full"
                                />
                            </div>
                            <span className="text-white text-xl font-bold leading-none">
                                EDC-SOLVE
                            </span>
                        </div>

                        <p className="text-base font-normal text-[#94A3B8] leading-[26px] max-w-[446px]">
                            The next-generation EDC platform that makes clinical trial management feel like magic.
                        </p>

                        <div className="flex gap-4">
                            {/* Social Icons */}
                            <div className="w-12 h-12 bg-[#1E2939] rounded-[14px] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#2a3d52] transition-colors">
                                <div className="w-5 h-5">
                                    <IconInstagram />
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-[#1E2939] rounded-[14px] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#2a3d52] transition-colors">
                                <div className="w-5 h-5">
                                    <IconLinkedIn />
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-[#1E2939] rounded-[14px] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#2a3d52] transition-colors">
                                <div className="w-5 h-5">
                                    {/* Twitter Placeholder */}
                                    <IconGlobe />
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-[#1E2939] rounded-[14px] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#2a3d52] transition-colors">
                                <div className="w-5 h-5">
                                    {/* Windows Placeholder */}
                                    <IconGlobe />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Product */}
                    <div>
                        <h3 className="text-xl font-bold leading-6 mb-6">Product</h3>
                        <ul className="space-y-3">
                            {productLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-base font-medium text-[var(--text-secondary)] hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div>
                        <h3 className="text-xl font-bold leading-6 mb-6">Company</h3>
                        <ul className="space-y-3">
                            {companyLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-base font-medium text-[#909090] hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Legal */}
                    <div>
                        <h3 className="text-xl font-bold leading-6 mb-6">Legal</h3>
                        <ul className="space-y-3">
                            {legalLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-base font-medium text-[#909090] hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-[#1e2939] pt-6 flex max-md:flex-col-reverse justify-between items-center gap-6 text-center">
                    <p className="text-sm font-normal text-[var(--text-secondary)]">
                        © 2025 DataCenter EDC Platform. Crafted with ❤ for researchers worldwide.
                    </p>
                    <div className="flex flex-wrap justify-center gap-8 max-md:gap-4">
                        {bottomLinks.map((link, idx) => (
                            <a key={idx} href="#" className="text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
