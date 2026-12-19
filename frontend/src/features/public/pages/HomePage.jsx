import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { ProjectCard } from "../../../design-system/organisms/ProjectCard.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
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
    <div className="flex flex-col gap-mono-loose">
      <section className="flex flex-col gap-mono-base py-mono-loose">
        <Tag tone="exclusive">Full Stack Developer | Freelance Builder | Tech Educator</Tag>
        <Text as="h1" scale={900} weight="semibold" className="max-w-3xl text-mono-coal-500 dark:text-white">
          abu fazal
        </Text>
        <Text as="p" scale={600} className="max-w-2xl text-mono-grey-500 dark:text-mono-grey-300">
          I build web applications, work on freelance projects, and explore AI-assisted development to
          turn ideas into practical digital experiences. I also teach computer fundamentals and web
          development offline.
        </Text>
        <div className="flex flex-wrap gap-mono-small">
          <Link to="/work">
            <Button variant="solid" size="lg">
              View work
              <Icon name="arrowRight" size={16} />
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">
              Contact me
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="coalOutline" size="lg">
              About me
            </Button>
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-mono-base" aria-labelledby="featured-title">
        <div className="flex flex-wrap items-end justify-between gap-mono-small">
          <div className="flex flex-col gap-mono-nano">
            <Text as="h2" id="featured-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Featured projects
            </Text>
            <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
              Selected work across freelance and institute projects.
            </Text>
          </div>
          <Link to="/work">
            <Button variant="coalOutline" size="sm">
              All projects
            </Button>
          </Link>
        </div>

        {featuredQuery.isLoading ? (
          <StateCard state="loading" title="Loading projects" description="Fetching the latest featured work." />
        ) : featuredQuery.isError ? (
          <StateCard
            state="error"
            title="Unable to load projects"
            description="Please try again in a moment. You can still browse all projects from the Work page."
            actionLabel="Retry"
            onAction={() => featuredQuery.refetch()}
          />
        ) : featured.length === 0 ? (
          <StateCard
            state="empty"
            title="No featured projects yet"
            description="Featured projects will appear here once published in the admin panel."
          />
        ) : (
          <div className="grid gap-mono-loose md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-mono-base" aria-labelledby="services-title">
        <Text as="h2" id="services-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Services
        </Text>
        <div className="grid gap-mono-loose sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 bg-white p-mono-base shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600"
            >
              <Text as="h3" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                {service.title}
              </Text>
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                {service.text}
              </Text>
            </article>
          ))}
        </div>
        <Link to="/contact">
          <Button variant="outline" size="sm">
            Start an enquiry
          </Button>
        </Link>
      </section>

      <section className="flex flex-col gap-mono-base" aria-labelledby="tech-title">
        <Text as="h2" id="tech-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Tech stack
        </Text>
        <div className="grid gap-mono-loose sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 p-mono-base dark:border-mono-grey-700">
              <Text as="h3" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                {group.title}
              </Text>
              <div className="flex flex-wrap gap-mono-nano">
                {group.items.map((item) => (
                  <Tag key={item} tone="neutral">
                    {item}
                  </Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-mono-base" aria-labelledby="journey-title">
        <Text as="h2" id="journey-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Current work and learning
        </Text>
        <div className="grid gap-mono-loose md:grid-cols-3">
          <div className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 p-mono-base dark:border-mono-grey-700">
            <Text as="h3" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Currently
            </Text>
            <ul className="flex flex-col gap-mono-nano">
              {journey.current.map((item) => (
                <li key={item}>
                  <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                    {item}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 p-mono-base dark:border-mono-grey-700">
            <Text as="h3" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Completed
            </Text>
            <ul className="flex flex-col gap-mono-nano">
              {journey.completed.map((item) => (
                <li key={item}>
                  <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                    {item}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 p-mono-base dark:border-mono-grey-700">
            <Text as="h3" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Learning / future
            </Text>
            <ul className="flex flex-col gap-mono-nano">
              {journey.future.map((item) => (
                <li key={item}>
                  <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                    {item}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-mono-loose dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="home-enquiry-title">
        <Text as="h2" id="home-enquiry-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Have a project or role in mind?
        </Text>
        <Text scale={300} className="max-w-2xl text-mono-grey-500 dark:text-mono-grey-300">
          Send a short message and share the details. I will use it to understand the scope and reply
          with the next step.
        </Text>
        <EnquiryForm source="home" />
      </section>
    </div>
  );
}
