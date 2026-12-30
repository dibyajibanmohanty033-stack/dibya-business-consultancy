import React, { useEffect, useState } from 'react';
import { DEFAULT_SETTINGS, SEED_FAQS, SEED_PACKAGES } from '../data/seed';
import { fetchPublicSiteData, type PublicSiteData } from '../lib/api';
import { initTracking } from '../lib/pixel';
import { captureUtmParams } from '../lib/utm';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { TrustStrip } from '../components/TrustStrip';
import { OpportunitiesSection } from '../components/OpportunitiesSection';
import { PackagesSection } from '../components/PackagesSection';
import { PresentationSection } from '../components/PresentationSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { TransparencySection } from '../components/TransparencySection';
import { AboutSection } from '../components/AboutSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { ConsultationFormSection } from '../components/ConsultationFormSection';
import { Footer } from '../components/Footer';
import { MobileStickyBar } from '../components/MobileStickyBar';

export const LandingPage: React.FC = () => {
  const [data, setData] = useState<PublicSiteData>({
    settings: DEFAULT_SETTINGS,
    packages: SEED_PACKAGES,
    testimonials: [],
    faqs: SEED_FAQS,
  });

  useEffect(() => {
    captureUtmParams();
    fetchPublicSiteData().then((loaded) => {
      setData(loaded);
      initTracking(loaded.settings.meta_pixel_id, loaded.settings.ga_id);
    });
  }, []);

  const { settings, packages, testimonials, faqs } = data;

  return (
    <div className="min-h-screen bg-white text-ink">
      <Header
        whatsappNumber={settings.whatsapp_number}
        announcementEnabled={settings.announcement_enabled === 'true'}
        announcementText={settings.announcement_text}
      />

      <main>
        <HeroSection
          headline={settings.hero_headline}
          subheadline={settings.hero_subheadline}
          photoUrl={settings.about_photo_url}
          whatsappNumber={settings.whatsapp_number}
        />

        <TrustStrip />

        <OpportunitiesSection whatsappNumber={settings.whatsapp_number} />

        <PackagesSection
          packages={packages}
          whatsappNumber={settings.whatsapp_number}
        />

        <PresentationSection
          videoUrl={settings.presentation_video_url}
          whatsappNumber={settings.whatsapp_number}
        />

        <HowItWorksSection />

        <TransparencySection
          screenshotsJson={settings.dashboard_screenshots}
          whatsappNumber={settings.whatsapp_number}
        />

        <AboutSection
          photoUrl={settings.about_photo_url}
          aboutText={settings.about_text}
          instagramUrl={settings.instagram_url}
          whatsappNumber={settings.whatsapp_number}
        />

        <TestimonialsSection testimonials={testimonials} />

        <FaqSection faqs={faqs} />

        <ConsultationFormSection whatsappNumber={settings.whatsapp_number} />
      </main>

      <Footer settings={settings} />
      <MobileStickyBar whatsappNumber={settings.whatsapp_number} />
    </div>
  );
};
