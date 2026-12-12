import React, { useState } from 'react';
import {
  CertTier,
  InstitutionBrandKey,
  OrganizationBrandKey,
} from '../types';
import accentureLogoSvg from '../assets/real/accenture-logo.svg';
import kpiPartnersLogoPng from '../assets/real/kpi-partners-color.png';
import wluWordmarkPng from '../assets/real/wlu-wordmark.png';
import wluSealPng from '../assets/real/wlu-seal.png';
import wluBuildingJpg from '../assets/real/wlu-building.jpg';
import sppuLogoPng from '../assets/real/sppu-logo.png';
import sppuCampusJpg from '../assets/real/sppu-campus.jpg';
import microsoftLogoSvg from '../assets/real/microsoft-logo.svg';
import msExpertBadgeSvg from '../assets/real/ms-expert-badge.svg';
import msAssociateBadgeSvg from '../assets/real/ms-associate-badge.svg';
import msFundamentalsBadgeSvg from '../assets/real/ms-fundamentals-badge.svg';

/* -------------------------------------------------------------------------- */
/*  Official Microsoft Logo                                                   */
/* -------------------------------------------------------------------------- */

export const MicrosoftSquareMark: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <img
    src={microsoftLogoSvg}
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    className={`${className} shrink-0 rounded-[2px]`}
  />
);

/* -------------------------------------------------------------------------- */
/*  Official Microsoft Learn Certification Badges                             */
/* -------------------------------------------------------------------------- */

const MICROSOFT_BADGE_MAP: Record<CertTier, { src: string; tierTitle: string }> = {
  expert: {
    src: msExpertBadgeSvg,
    tierTitle: 'Expert',
  },
  associate: {
    src: msAssociateBadgeSvg,
    tierTitle: 'Associate',
  },
  fundamentals: {
    src: msFundamentalsBadgeSvg,
    tierTitle: 'Fundamentals',
  },
};

export const MicrosoftCertBadge: React.FC<{
  code: string;
  tier: CertTier;
}> = ({ code, tier }) => {
  const [failed, setFailed] = useState(false);
  const badge = MICROSOFT_BADGE_MAP[tier];

  if (failed) {
    return (
      <div className="w-14 h-14 shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
        {code}
      </div>
    );
  }

  return (
    <img
      src={badge.src}
      alt={`Microsoft Certified ${badge.tierTitle} badge (${code})`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-14 h-14 shrink-0 object-contain drop-shadow-sm"
    />
  );
};

/* -------------------------------------------------------------------------- */
/*  Official Organization Logos (KPI Partners, Wilfrid Laurier, Accenture)    */
/* -------------------------------------------------------------------------- */

const COMPANY_LOGO_MAP: Record<
  OrganizationBrandKey,
  { src: string; imgClassMd: string; imgClassSm: string }
> = {
  'kpi-partners': {
    src: kpiPartnersLogoPng,
    imgClassMd: 'h-7 w-auto max-w-[104px] object-contain',
    imgClassSm: 'h-4 w-auto max-w-[68px] object-contain',
  },
  'wilfrid-laurier': {
    src: wluWordmarkPng,
    imgClassMd: 'h-7 w-auto max-w-[124px] object-contain',
    imgClassSm: 'h-4 w-auto max-w-[84px] object-contain',
  },
  accenture: {
    src: accentureLogoSvg,
    imgClassMd: 'h-6 w-auto max-w-[112px] object-contain',
    imgClassSm: 'h-3.5 w-auto max-w-[74px] object-contain',
  },
};

interface CompanyLogoProps {
  brandKey: OrganizationBrandKey;
  companyName: string;
  size?: 'sm' | 'md';
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  brandKey,
  companyName,
  size = 'md',
}) => {
  const [failed, setFailed] = useState(false);
  const logo = COMPANY_LOGO_MAP[brandKey];

  const plateClass =
    size === 'sm'
      ? 'inline-flex items-center justify-center h-7 px-2 py-1 rounded-md bg-white border border-slate-200 dark:border-slate-700/80 shadow-xs shrink-0'
      : 'inline-flex items-center justify-center h-11 px-3 py-1.5 rounded-lg bg-white border border-slate-200 dark:border-slate-700/80 shadow-sm shrink-0';

  if (failed) {
    return (
      <div className={plateClass} title={companyName}>
        <span className="font-display text-xs font-bold text-[#111827] whitespace-nowrap">
          {companyName}
        </span>
      </div>
    );
  }

  return (
    <div className={plateClass} title={companyName}>
      <img
        src={logo.src}
        alt={`${companyName} official logo`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={size === 'sm' ? logo.imgClassSm : logo.imgClassMd}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Official Educational Institute Emblems & Real Campus Photographs          */
/* -------------------------------------------------------------------------- */

const INSTITUTION_CREST_MAP: Record<InstitutionBrandKey, string> = {
  'wilfrid-laurier': wluSealPng,
  sppu: sppuLogoPng,
};

export const InstitutionCrest: React.FC<{
  institutionKey: InstitutionBrandKey;
  institutionName: string;
}> = ({ institutionKey, institutionName }) => {
  const [failed, setFailed] = useState(false);
  const src = INSTITUTION_CREST_MAP[institutionKey];

  return (
    <div
      className="w-12 h-12 rounded-xl p-1 shrink-0 flex items-center justify-center bg-white border border-slate-200 dark:border-slate-700/80 shadow-sm"
      title={institutionName}
    >
      {!failed ? (
        <img
          src={src}
          alt={`${institutionName} official emblem`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="font-display text-xs font-bold text-[#111827]">
          {institutionKey === 'wilfrid-laurier' ? 'WLU' : 'SPPU'}
        </span>
      )}
    </div>
  );
};

const CAMPUS_PHOTO_MAP: Record<
  InstitutionBrandKey,
  { src: string; objectPosition: string }
> = {
  'wilfrid-laurier': {
    src: wluBuildingJpg,
    objectPosition: 'object-[50%_38%]',
  },
  sppu: {
    src: sppuCampusJpg,
    objectPosition: 'object-[50%_55%]',
  },
};

export const InstitutionBanner: React.FC<{
  institutionKey: InstitutionBrandKey;
  institutionName: string;
  alt: string;
}> = ({ institutionKey, institutionName, alt }) => {
  const [failed, setFailed] = useState(false);
  const config = CAMPUS_PHOTO_MAP[institutionKey];

  return (
    <div className="relative w-full aspect-[16/8] overflow-hidden bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      {!failed ? (
        <img
          src={config.src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${config.objectPosition}`}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 flex items-center justify-center px-4 text-center">
          <span className="font-display text-sm font-semibold text-slate-200">
            {institutionName}
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
      />
    </div>
  );
};
