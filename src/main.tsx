import { createRoot } from "react-dom/client";
import "virtual:svg-icons-register";
import "nprogress/nprogress.css";
import App from "./App.tsx";
import "@/styles/index.css";

import { WebMonitor } from "web-observer-sdk";
import { MonitorErrorBoundary } from "web-observer-react-sdk";

if (import.meta.env.DEV) {
  document.body.classList.add("debug-screens");
}

// const reportUrl = import.meta.env.VITE_REPORT_URL;
// if (reportUrl) {
//   WebMonitor.init({
//     appId: "zheliyuan",
//     reportUrl,
//     enablePerformance: false,
//     enableSoftNavigation: false,
//     enableError: true,
//     sampleRate: 1.0,
//   });
// } else {
//   console.warn("[monitor] VITE_REPORT_URL 未配置，监控未启动");
// }

createRoot(document.getElementById("root")!).render(
  // <MonitorErrorBoundary
  //   reporter={WebMonitor}
  //   fallback={<div role="alert">页面出现异常，请刷新后重试。</div>}
  // >
  //   <App />
  // </MonitorErrorBoundary>,
  <App />,
);
