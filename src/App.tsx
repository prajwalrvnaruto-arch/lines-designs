import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const Home = lazy(() => import("@/pages/Home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("@/pages/About").then((m) => ({ default: m.About })));
const Services = lazy(() => import("@/pages/Services").then((m) => ({ default: m.Services })));
const Projects = lazy(() => import("@/pages/Projects").then((m) => ({ default: m.Projects })));
const ProjectDetail = lazy(() =>
  import("@/pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail }))
);
const Process = lazy(() => import("@/pages/Process").then((m) => ({ default: m.Process })));
const Contact = lazy(() => import("@/pages/Contact").then((m) => ({ default: m.Contact })));
const GetAQuote = lazy(() => import("@/pages/GetAQuote").then((m) => ({ default: m.GetAQuote })));

/** Minimal skeleton shown while a route chunk loads. */
function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="h-8 w-8 animate-pulse rounded-full border-2 border-travertine border-t-oak" />
    </div>
  );
}

const SITE_NAME = "Lines & Designs";
const SITE_URL = "https://linesanddesigns.in";

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: `${SITE_NAME} — Construction & Interior Designing Company in Bengaluru`,
    description:
      "Lines & Designs is a leading construction company and interior designing company in Bengaluru. Turnkey residential & commercial construction, architecture, 3D design, and luxury interiors.",
  },
  "/about": {
    title: `About Us — Construction & Interior Design Studio in Bengaluru | ${SITE_NAME}`,
    description:
      "Meet Lines & Designs — a Bengaluru-based architecture, civil construction and interior designing company in Kothanur crafting warm, contemporary spaces.",
  },
  "/services": {
    title: `Construction, Architecture & Interior Design Services in Bengaluru | ${SITE_NAME}`,
    description:
      "Turnkey civil construction, interior designing & execution, architectural planning, 3D design, and estimation services in Bengaluru by Lines & Designs.",
  },
  "/projects": {
    title: `Completed Construction & Interior Projects in Bengaluru | ${SITE_NAME}`,
    description:
      "Browse completed residential villas, farmhouses, and turnkey interior design & construction projects delivered across Bengaluru and Karnataka.",
  },
  "/process": {
    title: `Our 4-Step Design & Construction Process | ${SITE_NAME} Bengaluru`,
    description:
      "From initial consultation and 3D visualization to civil construction and final handover — discover how Lines & Designs delivers projects in Bengaluru.",
  },
  "/contact": {
    title: `Contact ${SITE_NAME} — Kothanur, Bengaluru Construction & Interior Studio`,
    description:
      "Get in touch with Lines & Designs in Kothanur, Bengaluru — call +91 90362 30549, WhatsApp, email, or visit our studio in Nakshathra Layout.",
  },
  "/get-a-quote": {
    title: `Get a Free Construction & Interior Design Quote in Bengaluru | ${SITE_NAME}`,
    description:
      "Request a free quote for house construction, commercial fit-outs, or interior designing in Bengaluru. Our team replies within one working day.",
  },
};

function setMetaAttr(selector: string, attr: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Sets document.title, meta description, canonical URL, and social tags on each route change. */
function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = ROUTE_META[pathname];
    const title = route?.title ?? `${SITE_NAME} — Construction & Interior Designing Company in Bengaluru`;
    const description =
      route?.description ??
      "Lines & Designs — architecture, civil construction and interior designing company in Bengaluru.";
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = title;
    setMetaAttr('meta[name="description"]', "content", description);
    setMetaAttr('link[rel="canonical"]', "href", canonicalUrl);
    setMetaAttr('meta[property="og:title"]', "content", title);
    setMetaAttr('meta[property="og:description"]', "content", description);
    setMetaAttr('meta[property="og:url"]', "content", canonicalUrl);
    setMetaAttr('meta[name="twitter:title"]', "content", title);
    setMetaAttr('meta[name="twitter:description"]', "content", description);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Sets document.title + meta description per route */}
      <RouteMeta />
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Suspense fallback={<RouteFallback />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<RouteFallback />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="services"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Services />
              </Suspense>
            }
          />
          <Route
            path="projects"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Projects />
              </Suspense>
            }
          />
          <Route
            path="projects/:id"
            element={
              <Suspense fallback={<RouteFallback />}>
                <ProjectDetail />
              </Suspense>
            }
          />
          <Route
            path="process"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Process />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="get-a-quote"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GetAQuote />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Home />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}