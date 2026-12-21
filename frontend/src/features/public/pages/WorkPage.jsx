import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Header } from "../../../design-system/organisms/Header.jsx";
import { Footer } from "../../../design-system/organisms/Footer.jsx";

const projects = [
  {
    _id: "sabr-studio",
    title: "Sabr Studio",
    year: "2024",
    category: "sabr-studio",
    description:
      "Headless e-commerce platform with custom design system and lightning-fast edge rendering.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcvt6A0PEjxcObUjilyjJU4cVZ9fX5-0jyO2r-8iBPxFqsmJxVj1J4geGvCJCbgi8KDh5vQPtNMmYFS9fut0TxTa3ZL6mphKPu-dpiXb6ToYEWeH-cVpyjIFXVvjE09sFNdsj2o0_pkAKQ8HanAqyjzIoAiQoxHMKMmOp9UeswDNyGl6oQLIESsb0gXaUs33jjFlmLWpfZ7LlDb_ok95QxbFn7FqXZC5oChLUIzTI"
  },
  {
    _id: "jamia-academy",
    title: "Jamia Academy",
    year: "2023",
    category: "jamia-academy",
    description:
      "Scalable learning management system built for high-throughput course delivery and interactive student portals.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAFIGYlJrXwCPFwYku3MLm0p2YON4y8aIGRydtaz-runhkGcpC0GSrK28Y_byt1YipHKcliiMEXGdsZl7D59QRPB08wzXsClT_M4p17zALodWFQW70VMYIHeZjKjG7uHyjrjktkWIbwUs__W_SMG5xJhNmQ_-k1GulUcK7VsQME0Q9UNeeBNstbmLmnvR-OCx2uU61DOFZCNimvzrEls6oXiIrPxKGxD5lWKU6rxRw"
  },
  {
    _id: "vostok-protocol",
    title: "Vostok Protocol",
    year: "2023",
    category: "fullstack",
    description:
      "Decentralized finance liquidity pool manager with real-time websocket order book integration.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQiR2ecQLUcP3jnLYOS2Nzgj7uFSFK8i0H-Gm8N9NhK19A9Xf933mbVP1HcqC4fHq26aGfNfYR1A1Kq8wWd6l47JPakv6oEST_QgLQaaPaDrEJvgj_nczi5_5BcFVCzRIZYkC_JIwbpQNZ6D2oAqxipfSYetdNyWPqjTxLfExzSPsW-nH4W6Nx2mgisSM9mmJ6ZZdl9nhDz7VLTzvCPfxrwcYG8vqvF1pm_tKu2zs"
  },
  {
    _id: "kairo-headless-cms",
    title: "Kairo Headless CMS",
    year: "2022",
    category: "brand react",
    description:
      "Blazing fast editorial content management system designed for multi-channel publishing.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKNWR5W-ZSbDsK32PNOEl3ZlI8S7GoimWnJHftWppqSBZg2o0NRDXs5z5s6oNE_Srl33QWls1EvxzcwKgbNoQiS7Br4wLdIUd_Er7iz0vOjnHul-S6yf-vxl_oKNko0F7wejf1l9GfukErUmThLqsJY0nv7S2q6FdPvj4ZvEQ3Ar3PU01WR9R3Pr6sPwcUP0LeusKJmwh_iwsjw3cC9HQW9bhveslErn5JDMaN0qg"
  },
  {
    _id: "unite-for-nation",
    title: "Unite for Nation",
    year: "2024",
    category: "unite-for-nation",
    description:
      "Nationwide civil community initiative platform featuring distributed dispatch and verified civic engagement networks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQiR2ecQLUcP3jnLYOS2Nzgj7uFSFK8i0H-Gm8N9NhK19A9Xf933mbVP1HcqC4fHq26aGfNfYR1A1Kq8wWd6l47JPakv6oEST_QgLQaaPaDrEJvgj_nczi5_5BcFVCzRIZYkC_JIwbpQNZ6D2oAqxipfSYetdNyWPqjTxLfExzSPsW-nH4W6Nx2mgisSM9mmJ6ZZdl9nhDz7VLTzvCPfxrwcYG8vqvF1pm_tKu2zs"
  }
];

const filterOptions = [
  { value: "all", label: "All Projects" },
  { value: "sabr-studio", label: "Sabr Studio" },
  { value: "jamia-academy", label: "Jamia Academy" },
  { value: "unite-for-nation", label: "Unite for Nation" }
];

export default function WorkPage() {
  const [filter, setFilter] = useState("all");

  const filtered = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <main className="w-full bg-surface text-on-surface">
      <Header currentPath="/work" />

      {/* Projects Hero */}
      <section className="relative px-margin pt-space-xl pb-space-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col items-start gap-space-md">
          <div className="flex items-center gap-space-sm text-code-sm uppercase tracking-widest text-on-surface-variant">
            <span>// ARCHIVE 01—24</span>
            <span>/</span>
            <span>WORKS &amp; SYSTEMS</span>
          </div>
          <h1 className="font-heading text-display-xl text-primary max-w-4xl tracking-tighter">
            SELECTED WORKS &amp; DIGITAL ARCHITECTURE
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mt-space-sm">
            A curated collection of full-stack systems, high-performance web applications, and editorial brand
            identities engineered with uncompromising precision.
          </p>
        </div>
      </section>

      {/* Projects Introduction & Filter Controls */}
      <section className="px-margin py-space-xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-space-lg">
          <div className="flex flex-col gap-space-xs max-w-xl">
            <span className="text-code-sm text-on-surface-variant uppercase tracking-wider">
              FILTER BY STACK
            </span>
            <div className="flex flex-wrap gap-space-sm mt-space-sm" id="filter-controls">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  className={`px-space-md py-space-sm rounded-lg font-semibold text-body-md transition-all ${
                    filter === opt.value
                      ? "bg-primary text-on-primary"
                      : "border border-outline hover:bg-surface-variant text-on-surface hover:text-on-surface-variant"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-space-md">
            <span className="text-code-sm text-on-surface-variant">VIEW MODE:</span>
            <div className="flex border border-outline rounded-lg p-space-xs gap-space-xs bg-surface-container-low">
              <button className="p-space-sm bg-primary text-on-primary rounded flex items-center justify-center">
                <Icon name="grid" size={16} />
              </button>
              <button className="p-space-sm text-on-surface-variant hover:text-on-surface rounded flex items-center justify-center">
                <Icon name="list" size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="px-margin py-space-2xl border-b border-outline-variant bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <span className="px-space-sm py-space-xs border border-outline text-code-sm rounded">
                FEATURED CASE STUDY
              </span>
              <span className="text-code-sm text-on-surface-variant">// 2024</span>
            </div>
            <h2 className="font-heading text-headline-lg text-primary text-4xl">
              Sabr Studio — E-Commerce &amp; Editorial Platform
            </h2>
            <p className="font-body-lg text-on-surface-variant">
              An ultra-minimalist digital flagship built for a contemporary design house. Features headless Shopify
              architecture, custom WebGL product viewers, and blazing-fast edge rendering via Next.js.
            </p>
            <div className="flex flex-wrap gap-space-sm my-space-sm">
              <span className="px-space-sm py-space-xs border border-outline-variant rounded font-code-sm text-on-surface-variant">
                Next.js
              </span>
              <span className="px-space-sm py-space-xs border border-outline-variant rounded font-code-sm text-on-surface-variant">
                GraphQL
              </span>
              <span className="px-space-sm py-space-xs border border-outline-variant rounded font-code-sm text-on-surface-variant">
                Tailwind CSS
              </span>
              <span className="px-space-sm py-space-xs border border-outline-variant rounded font-code-sm text-on-surface-variant">
                Shopify Storefront API
              </span>
            </div>
            <div className="flex items-center gap-space-md pt-space-md">
              <Link
                to="/work/sabr-studio"
                className="px-space-lg py-space-md bg-primary text-on-primary font-semibold rounded-lg flex items-center gap-space-sm hover:bg-surface-variant transition-colors"
              >
                <span>Explore Case Study</span>
                <Icon name="arrowRight" size={16} />
              </Link>
              <Link
                to="/work/sabr-studio"
                className="px-space-lg py-space-md border border-outline text-on-surface font-semibold rounded-lg flex items-center gap-space-sm hover:bg-surface-variant transition-colors"
              >
                <span>Live Preview</span>
                <Icon name="externalLink" size={16} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative group overflow-hidden rounded-xl border border-outline-variant">
            <div
              className="w-full h-[400px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSM7Q-oiVcjst1g2Ay6B_W92eWQOiXveFLiluoOFBMYF92yzB4uqPwAveNH3jq0RlYHN-ciYYaeN7ebO1XWvVVELEKIuUVTXuL0Ah4DqP_Kp5Sv9k72ChTagt_3gVvozM7WwxhR7Tl3_iXbO3iBYeq0PtRe1jMuTDbUi8Qqf8UyuHUSpB5B0ZV11s31A8cCAKm9_tfe6khISYA9bZUxFLaj6sS4benAWGsOMxZCwA')"
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 p-space-md bg-surface/90 backdrop-blur-md border border-outline-variant flex justify-between items-center">
              <span className="font-code-md text-on-surface">PERFORMANCE: 100/100</span>
              <span className="font-code-md text-on-surface-variant">LIGHTHOUSE OPTIMIZED</span>
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="px-margin py-space-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-code-sm uppercase tracking-widest text-on-surface-variant">
                // COMPLETE ARCHIVE
              </span>
              <h2 className="font-heading text-headline-lg text-primary mt-space-xs">
                All Systems &amp; Works
              </h2>
            </div>
            <span className="font-code-md text-on-surface-variant">
              Showing 1–8 of 8 entries
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {filtered.map((project) => (
              <div
                key={project._id}
                className="border border-outline-variant rounded-xl overflow-hidden bg-surface-container-lowest flex flex-col group hover:border-primary transition-colors"
                data-category={project.category}
              >
                <a
                  to={`/work/${project._id}`}
                  className="relative overflow-hidden aspect-[16/10] block"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 px-space-sm py-space-xs bg-primary text-on-primary font-code-sm rounded">
                    FEATURED
                  </div>
                </a>
                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div>
                    <div className="flex justify-between items-start mb-space-xs">
                      <h3 className="font-heading text-headline-sm text-primary text-xl">
                        <Link to={`/work/${project._id}`} className="hover:underline">
                          {project.title}
                        </Link>
                      </h3>
                      <span className="font-code-md text-on-surface-variant">{project.year}</span>
                    </div>
                    <p className="font-body-md text-on-surface-variant">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-space-sm pt-space-md border-t border-outline-variant text-body-sm">
                    <a
                      href="#"
                      className="px-space-md py-space-xs border border-outline hover:bg-surface-variant text-on-surface font-semibold rounded flex items-center gap-space-xs transition-colors"
                    >
                      <span>GitHub</span>
                      <Icon name="externalLink" size={16} />
                    </a>
                    <a
                      href="#"
                      className="px-space-md py-space-xs border border-outline hover:bg-surface-variant text-on-surface font-semibold rounded flex items-center gap-space-xs transition-colors"
                    >
                      <span>Live URL</span>
                      <Icon name="externalLink" size={16} />
                    </a>
                    <Link
                      to={`/work/${project._id}`}
                      className="px-space-md py-space-xs bg-primary text-on-primary font-semibold rounded flex items-center gap-space-xs hover:bg-surface-variant transition-colors ml-auto"
                    >
                      <span>View Project</span>
                      <Icon name="arrowRight" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-space-lg">
            <button
              className="px-space-xl py-space-md border border-outline hover:bg-primary hover:text-on-primary font-semibold rounded-lg transition-colors text-body-md flex items-center gap-space-sm"
            >
              <span>Load More Projects</span>
              <Icon name="expand" size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Project Details CTA */}
      <section className="px-margin py-space-2xl border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-space-xl text-center md:text-left">
          <div className="flex flex-col gap-space-sm max-w-2xl">
            <span className="text-code-sm uppercase tracking-widest text-on-surface-variant">
              // SYSTEM ARCHITECTURE
            </span>
            <h2 className="font-heading text-headline-lg text-primary">
              Need a custom technical breakdown or architectural consultation?
            </h2>
            <p className="font-body-lg text-on-surface-variant">
              Every repository comes with complete documentation, stress-test logs, and scalable CI/CD configuration pipelines.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-space-xl py-space-lg bg-primary text-on-primary font-semibold rounded-lg hover:bg-surface-variant transition-colors whitespace-nowrap"
          >
            Request System Audit
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-margin py-space-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-space-lg">
          <span className="text-code-sm uppercase tracking-widest text-on-surface-variant">
            // GET IN TOUCH
          </span>
          <h2 className="font-heading text-display-lg text-primary max-w-3xl">
            Let's build resilient software together.
          </h2>
          <p className="font-body-lg text-on-surface-variant max-w-xl">
            Currently booking select engineering contracts and technical advisory roles for Q3/Q4.
          </p>
          <div className="flex flex-col sm:flex-row gap-space-md mt-space-md w-full max-w-md justify-center">
            <input
              className="px-space-md py-space-md rounded-lg border border-outline bg-transparent text-on-surface placeholder:text-outline outline-none focus:border-primary flex-1"
              placeholder="Enter your email address"
              type="email"
            />
            <button
              className="px-space-xl py-space-md bg-primary text-on-primary font-semibold rounded-lg hover:bg-surface-variant transition-colors"
            >
              Initialize Contact
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
