import React from 'react';
import PageBanner from '../components/PageBanner';
import GuidelinesSection from '../components/GuidelinesSection';

export default function GuidelinesPage({ t, lang }) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.guidelines}
        eyebrow={t.pages.guidelines.eyebrow}
        title={t.pages.guidelines.title}
        subtitle={t.pages.guidelines.subtitle}
      />

      <GuidelinesSection t={t} lang={lang} hideSectionHeader />
    </div>
  );
}
