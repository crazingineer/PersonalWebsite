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
import { RegionCode } from './types';

export const App: React.FC = () => {
  const [region, setRegion] = useState<RegionCode>(() => detectBrowserRegion());
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedFlowId, setSelectedFlowId] = useState<string>(ARCHITECTURE_FLOWS[0].id);
  const manualOverrideRef = useRef(false);

  const profile = REGIONAL_PROFILES[region];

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
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] flex flex-col font-sans">
      <Navbar
        resumeButtonLabel={profile.resumeButtonLabel}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      <main className="flex-grow">
        <HeroSection
          profile={profile}
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onExploreCases={handleExploreCases}
        />

        <CaseStudiesSection
          onSelectArchitectureFlow={handleSelectArchitectureFlow}
        />

        <ArchitectureExplorer
          selectedFlowId={selectedFlowId}
          onFlowChange={setSelectedFlowId}
        />

        <ExperienceSection profile={profile} />

        <CredentialsSection profile={profile} />

        <ContactSection
          profile={profile}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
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
