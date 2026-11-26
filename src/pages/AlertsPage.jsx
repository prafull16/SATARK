import React from 'react';
import PageBanner from '../components/PageBanner';
import LiveAlertsSection from '../components/LiveAlertsSection';

export default function AlertsPage({
  t,
  lang,
  alerts,
  userLocation,
  onLocationUpdate,
  onSelectAlert,
  onTriggerToast,
  onTriggerOverlay,
}) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.alerts}
        eyebrow={t.pages.alerts.eyebrow}
        title={t.pages.alerts.title}
        subtitle={t.pages.alerts.subtitle}
      />

      <LiveAlertsSection
        t={t}
        lang={lang}
        alerts={alerts}
        userLocation={userLocation}
        onLocationUpdate={onLocationUpdate}
        onSelectAlert={onSelectAlert}
        onTriggerToast={onTriggerToast}
        onTriggerOverlay={onTriggerOverlay}
        hideSectionHeader
      />
    </div>
  );
}
