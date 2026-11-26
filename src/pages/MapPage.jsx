import React from 'react';
import PageBanner from '../components/PageBanner';
import MapView from '../components/MapView';

export default function MapPage({ t, lang, theme, alerts, userLocation, onSelectAlert }) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.map}
        eyebrow={t.pages.map.eyebrow}
        title={t.pages.map.title}
        subtitle={t.pages.map.subtitle}
      />

      <MapView
        t={t}
        lang={lang}
        theme={theme}
        alerts={alerts}
        userLocation={userLocation}
        onSelectAlert={onSelectAlert}
        hideSectionHeader
      />
    </div>
  );
}
