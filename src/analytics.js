// Google Analytics (GA4)
//
// Paste your Measurement ID between the quotes below. You can find it in
// Google Analytics → Admin → Data streams → your web stream. It looks like
// "G-ABC123XYZ". Leave it empty ("") to turn analytics off.
const GA_MEASUREMENT_ID = "G-7ZRH4JMN3J";

// Only the published site is counted, not previews on your own computer.
const isLiveSite = import.meta.env.PROD && !["localhost", "127.0.0.1"].includes(location.hostname);

export function startAnalytics() {
  if (!GA_MEASUREMENT_ID || !isLiveSite) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
}
