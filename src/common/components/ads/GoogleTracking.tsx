import { useEffect } from "react";
import useGetWebsiteSettings from "@/features/settings/api/useGetWebsiteSettings";

export default function GoogleTracking() {
  const { data } = useGetWebsiteSettings();

  useEffect(() => {
    if (!data?.google_tag_manager_id && !data?.analytics_google_id) return;
    // GTM
    if (data.google_tag_manager_id) {
      const gtmScript = document.createElement("script");
      gtmScript.innerHTML = `
        (function(w,d,s,l,i){
          w[l]=w[l]||[];
          w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
          var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),
          dl=l!='dataLayer'?'&l='+l:'';
          j.async=true;
          j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
          f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${data.google_tag_manager_id}');
      `;
      document.head.appendChild(gtmScript);
    }

    // GA4
    if (data.analytics_google_id) {
      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${data.analytics_google_id}`;
      document.head.appendChild(gaScript);

      const gaInline = document.createElement("script");
      gaInline.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${data.analytics_google_id}');
      `;
      document.head.appendChild(gaInline);
    }
  }, [data]);

  if (!data?.google_tag_manager_id) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${data.google_tag_manager_id}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}