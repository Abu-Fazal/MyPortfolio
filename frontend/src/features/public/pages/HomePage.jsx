import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiProjectCard } from "../../../design-system/organisms/SushiProjectCard.jsx";
import { SushiEnquiryForm } from "../../../design-system/organisms/SushiEnquiryForm.jsx";
import { contentApi } from "../../../services/api/content.api.js";

const services = [
  {
    title: "Full Stack Web Development",
    text: "End-to-end web applications with a responsive frontend and a secure, documented backend."
  },
  {
    title: "MERN Stack Development",
    text: "MongoDB, Express, React, and Node.js applications built for clear data flow and maintainability."
  },
  {
    title: "Frontend Development",
    text: "React interfaces with careful typography, responsive layouts, and accessible interaction states."
  },
  {
    title: "Responsive Website Development",
    text: "Pages that remain usable from small mobile screens through large desktop displays."
  },
  {
    title: "Backend API Development",
    text: "REST APIs with validation, consistent error responses, and safe data access."
  },
  {
    title: "Database Integration",
    text: "MongoDB schemas and queries designed around the real relationships in the product."
  },
  {
    title: "UI Implementation",
    text: "Turning approved layouts into polished interfaces using a consistent design system."
  },
  {
    title: "AI-Assisted Development",
    text: "Practical use of AI-assisted coding and prompt engineering to improve workflow and delivery."
  }
];

const techGroups = [
  {
    title: "Core Web",
    items: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Frontend",
    items: ["React", "Responsive UI Development", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose"]
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
  },
  {
    title: "Deployment",
    items: ["Vercel", "Netlify", "Hostinger"]
  }
];

const journey = {
  current: ["Sabr Studio", "Jamia Academy", "Freelance development", "Offline teaching"],
  completed: ["Frontend and full-stack learning path", "Real client and institute projects", "AI-assisted development workflow"],
  future: ["DSA", "System Design", "Full-stack depth", "Prompt engineering and AI tools", "Communication and teaching skills"]
};

export default function HomePage() {
  const featuredQuery = useQuery({
    queryKey: ["projects", "featured"],
    queryFn: async () => (await contentApi.listProjects({ limit: 3, featured: true })).data.data
  });

  const featured = featuredQuery.data?.items || [];

  return (
    <div className="flex flex-col gap-sushi-loose">
      <section className="flex flex-col gap-sushi-base py-sushi-loose">
        <SushiTag tone="exclusive">Full Stack Developer | Freelance Builder | Tech Educator</SushiTag>
        <SushiText as="h1" scale={900} weight="semibold" className="max-w-3xl text-sushi-coal-500 dark:text-white">
          abu fazal
        </SushiText>
        <SushiText as="p" scale={600} className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300">
          I build web applications, work on freelance projects, and explore AI-assisted development to
          turn ideas into practical digital experiences. I also teach computer fundamentals and web
          development offline.
        </SushiText>
        <div className="flex flex-wrap gap-sushi-small">
          <Link to="/work">
            <SushiButton variant="solid" size="lg">
              View work
              <SushiIcon name="arrowRight" size={16} />
            </SushiButton>
          </Link>
          <Link to="/contact">
            <SushiButton variant="outline" size="lg">
              Contact me
            </SushiButton>
          </Link>
          <Link to="/about">
            <SushiButton variant="coalOutline" size="lg">
              About me
            </SushiButton>
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-sushi-base" aria-labelledby="featured-title">
        <div className="flex flex-wrap items-end justify-between gap-sushi-small">
          <div className="flex flex-col gap-sushi-nano">
            <SushiText as="h2" id="featured-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Featured projects
            </SushiText>
            <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              Selected work across freelance and institute projects.
            </SushiText>
          </div>
          <Link to="/work">
            <SushiButton variant="coalOutline" size="sm">
              All projects
            </SushiButton>
          </Link>
        </div>

        {featuredQuery.isLoading ? (
          <SushiStateCard state="loading" title="Loading projects" description="Fetching the latest featured work." />
        ) : featuredQuery.isError ? (
          <SushiStateCard
            state="error"
            title="Unable to load projects"
            description="Please try again in a moment. You can still browse all projects from the Work page."
            actionLabel="Retry"
            onAction={() => featuredQuery.refetch()}
          />
        ) : featured.length === 0 ? (
          <SushiStateCard
            state="empty"
            title="No featured projects yet"
            description="Featured projects will appear here once published in the admin panel."
          />
        ) : (
          <div className="grid gap-sushi-loose md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <SushiProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-sushi-base" aria-labelledby="services-title">
        <SushiText as="h2" id="services-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Services
        </SushiText>
        <div className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 bg-white p-sushi-base shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
            >
              <SushiText as="h3" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                {service.title}
              </SushiText>
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                {service.text}
              </SushiText>
            </article>
          ))}
        </div>
        <Link to="/contact">
          <SushiButton variant="outline" size="sm">
            Start an enquiry
          </SushiButton>
        </Link>
      </section>

      <section className="flex flex-col gap-sushi-base" aria-labelledby="tech-title">
        <SushiText as="h2" id="tech-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Tech stack
        </SushiText>
        <div className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-base dark:border-sushi-grey-700">
              <SushiText as="h3" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                {group.title}
              </SushiText>
              <div className="flex flex-wrap gap-sushi-nano">
                {group.items.map((item) => (
                  <SushiTag key={item} tone="neutral">
                    {item}
                  </SushiTag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-sushi-base" aria-labelledby="journey-title">
        <SushiText as="h2" id="journey-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Current work and learning
        </SushiText>
        <div className="grid gap-sushi-loose md:grid-cols-3">
          <div className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-base dark:border-sushi-grey-700">
            <SushiText as="h3" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Currently
            </SushiText>
            <ul className="flex flex-col gap-sushi-nano">
              {journey.current.map((item) => (
                <li key={item}>
                  <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                    {item}
                  </SushiText>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-base dark:border-sushi-grey-700">
            <SushiText as="h3" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Completed
            </SushiText>
            <ul className="flex flex-col gap-sushi-nano">
              {journey.completed.map((item) => (
                <li key={item}>
                  <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                    {item}
                  </SushiText>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-base dark:border-sushi-grey-700">
            <SushiText as="h3" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Learning / future
            </SushiText>
            <ul className="flex flex-col gap-sushi-nano">
              {journey.future.map((item) => (
                <li key={item}>
                  <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                    {item}
                  </SushiText>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="home-enquiry-title">
        <SushiText as="h2" id="home-enquiry-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Have a project or role in mind?
        </SushiText>
        <SushiText scale={300} className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300">
          Send a short message and share the details. I will use it to understand the scope and reply
          with the next step.
        </SushiText>
        <SushiEnquiryForm source="home" />
      </section>
    </div>
  );
}
