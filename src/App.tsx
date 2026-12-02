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

const ROUTE_META: Record<string, { title: string; description: string; keywords?: string }> = {
  "/": {
    title: `${SITE_NAME} — Construction & Interior Designing Company in Bengaluru`,
    description:
      "Lines & Designs is a leading construction company and interior designing company in Bengaluru. Turnkey residential & commercial construction, architecture, 3D design, and luxury interiors.",
    keywords:
      "construction company in Bengaluru, interior designing company in Bengaluru, civil construction Bengaluru, home interiors Bengaluru, residential architects Bengaluru, 3D design Bengaluru, building construction Bengaluru, Lines and Designs",
  },
  "/about": {
    title: `About Us — Construction & Interior Design Studio in Bengaluru | ${SITE_NAME}`,
    description:
      "Meet Lines & Designs — a Bengaluru-based architecture, civil construction and interior designing company in Kothanur crafting warm, contemporary spaces.",
  },
  "/services": {
    title: `Construction, Architecture & Interior Design Services in Bengaluru | ${SITE_NAME}`,
    description:
      "Architecture, 2D floor plans, 3D visualisation, cost estimation, civil construction, building construction, home renovations, landscaping, property management, home & corporate interiors, wall painting, wallpapers, stone paving & exterior cladding in Bengaluru.",
    keywords:
      "site inspection and marking Bengaluru, 2D floor plans Bengaluru, 3D visualisation walkthroughs Bengaluru, construction estimation Bengaluru, building construction Bengaluru, home renovations Bengaluru, landscaping Bengaluru, property management Bengaluru, home interiors Bengaluru, shop interiors Bengaluru, corporate house interiors Bengaluru, painting of walls Bengaluru, wallpapers Bengaluru, paving of stones Bengaluru, exterior cladding Bengaluru",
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

/** Sets document.title, meta description, keywords, canonical URL, and social tags on each route change. */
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
    if (route?.keywords) {
      setMetaAttr('meta[name="keywords"]', "content", route.keywords);
    }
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