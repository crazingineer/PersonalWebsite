import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { REGIONAL_PROFILES } from './data/regionalData';
import { ARCHITECTURE_FLOWS } from './data/architectureFlows';
import {
  detectBrowserRegion,
  persistRegionChoice,
  resolveBrowserGeoIpRegion,
} from './utils/regionDetection';
import {
  ThemeMode,
  applyDocumentTheme,
  detectBrowserTheme,
  persistThemeChoice,
} from './utils/themeDetection';
import { useEditorialReveal, useScrollSpy } from './hooks/useScrollSpy';
import { RegionCode } from './types';

const SCROLL_SPY_SECTIONS = [
  'overview',
  'case-studies',
  'architecture',
  'experience',
  'credentials',
  'contact',
] as const;

const EditorialReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { ref, isVisible } = useEditorialReveal();
  return (
    <div
      ref={ref}
      className={`editorial-reveal ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      {children}
    </div>
  );
};

export const App: React.FC = () => {
  const [region, setRegion] = useState<RegionCode>(() => detectBrowserRegion());
  const [theme, setTheme] = useState<ThemeMode>(() => detectBrowserTheme());
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedFlowId, setSelectedFlowId] = useState<string>(ARCHITECTURE_FLOWS[0].id);
  const manualOverrideRef = useRef(false);

  const profile = REGIONAL_PROFILES[region];
  const { activeSection, scrollProgress } = useScrollSpy(SCROLL_SPY_SECTIONS);

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    resolveBrowserGeoIpRegion(controller.signal).then((geoRegion) => {
      if (geoRegion && !manualOverrideRef.current && !controller.signal.aborted) {
        setRegion(geoRegion);
      }
    });

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    document.title = profile.pageTitle;
    document.documentElement.dataset.region = region.toLowerCase();
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', profile.metaDescription);
    }
  }, [profile.pageTitle, profile.metaDescription, region]);

  const handleChangeRegion = (nextRegion: RegionCode) => {
    manualOverrideRef.current = true;
    setRegion(nextRegion);
    persistRegionChoice(nextRegion);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      persistThemeChoice(next);
      return next;
    });
  };

  const handleExploreCases = () => {
    const el = document.getElementById('case-studies');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectArchitectureFlow = (flowId: string) => {
    setSelectedFlowId(flowId);
    const el = document.getElementById('architecture');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0F19] text-[#111827] dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Navbar
        resumeButtonLabel={profile.resumeButtonLabel}
        onOpenResumeModal={() => setResumeModalOpen(true)}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-grow">
        <HeroSection
          profile={profile}
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onExploreCases={handleExploreCases}
        />

        <EditorialReveal>
          <CaseStudiesSection
            onSelectArchitectureFlow={handleSelectArchitectureFlow}
          />
        </EditorialReveal>

        <ArchitectureExplorer
          selectedFlowId={selectedFlowId}
          onFlowChange={setSelectedFlowId}
          isDark={theme === 'dark'}
        />

        <EditorialReveal>
          <ExperienceSection profile={profile} />
        </EditorialReveal>

        <EditorialReveal>
          <CredentialsSection profile={profile} />
        </EditorialReveal>

        <EditorialReveal>
          <ContactSection
            profile={profile}
            onOpenResumeModal={() => setResumeModalOpen(true)}
          />
        </EditorialReveal>
      </main>

      <Footer
        profile={profile}
        region={region}
        onChangeRegion={handleChangeRegion}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        profile={profile}
      />
    </div>
  );
};

export default App;
