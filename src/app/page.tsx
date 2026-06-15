'use client';

import { useEffect } from 'react';
import Header from '@/ui/nav/Header';
import Footer from '@/ui/nav/Footer';
import HeroSection from './_components/HeroSection';
import SecurityFeaturesSection from './_components/SecurityFeaturesSection';
import UserManagementSection from './_components/UserManagementSection';
import FeaturesGridSection from './_components/FeaturesGridSection';
import SupportSection from './_components/SupportSection';
import CTASection from './_components/CTASection';

export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('edc_logging_out');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <SecurityFeaturesSection />
        <UserManagementSection />
        <FeaturesGridSection />
        <SupportSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
