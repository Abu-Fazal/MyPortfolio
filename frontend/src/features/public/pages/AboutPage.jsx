import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";

const skillGroups = [
  {
    title: "Web fundamentals",
    items: ["HTML", "CSS", "JavaScript", "Responsive design"]
  },
  {
    title: "Frontend",
    items: ["React", "Tailwind CSS", "Framer Motion", "UI implementation"]
  },
  {
    title: "Backend and database",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"]
  },
  {
    title: "Working style",
    items: ["Git", "GitHub", "Testing", "Deployment", "AI-assisted development"]
  }
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-mono-loose py-mono-loose">
      <section className="flex flex-col gap-mono-base">
        <Tag tone="exclusive">About</Tag>
        <Text as="h1" scale={900} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Learn more about my work and teaching
        </Text>
        <Text as="p" scale={500} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          I am Abu Fazal, a Full Stack Developer, Freelance Builder, and Tech Educator. I build web
          applications, work on freelance projects, and teach computer fundamentals and web
          development at Jamia Academy.
        </Text>
      </section>

      <section className="grid gap-mono-loose md:grid-cols-2" aria-labelledby="journey-title">
        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 p-mono-loose dark:border-mono-grey-700">
          <Text as="h2" id="journey-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Professional journey
          </Text>
          <ol className="flex flex-col gap-mono-small">
            <li className="flex flex-col gap-mono-nano">
              <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                Started with the basics
              </Text>
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                My development journey began with HTML and CSS, and I gradually developed an interest
                in frontend and full-stack development.
              </Text>
            </li>
            <li className="flex flex-col gap-mono-nano">
              <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                Building real projects
              </Text>
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                I focused on planning, UI/UX, implementation, testing, and deployment through
                projects such as Sabr Studio, Jamia Academy, and Unite for Nation.
              </Text>
            </li>
            <li className="flex flex-col gap-mono-nano">
              <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                Teaching and building
              </Text>
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                Alongside development, I teach computer fundamentals and web development, helping
                learners understand programming concepts and build practical web projects.
              </Text>
            </li>
          </ol>
        </div>

        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 p-mono-loose dark:border-mono-grey-700">
          <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Skills and expertise
          </Text>
          <div className="flex flex-col gap-mono-base">
            {skillGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-mono-nano">
                <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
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
        </div>
      </section>

      <section className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-mono-loose dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="teaching-title">
        <Text as="h2" id="teaching-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Tech Educator at Jamia Academy
        </Text>
        <Text scale={400} weight="medium" className="text-mono-coal-500 dark:text-white">
          Computer fundamentals and web development instructor
        </Text>
        <Text scale={300} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          I teach basic and advanced computer concepts, HTML, CSS, JavaScript, and practical website
          development. The goal is to help learners understand programming ideas and build practical
          projects of their own.
        </Text>
        <div className="flex flex-wrap gap-mono-nano">
          {["Basic computer concepts", "Advanced computer concepts", "Web development", "HTML", "CSS", "JavaScript", "Practical projects"].map((item) => (
            <Tag key={item} tone="info">
              {item}
            </Tag>
          ))}
        </div>
      </section>

      <section className="grid gap-mono-loose md:grid-cols-2" aria-labelledby="direction-title">
        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 p-mono-loose dark:border-mono-grey-700">
          <Text as="h2" id="direction-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Career direction
          </Text>
          <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
            I am open to full-time roles, internships, and freelance web development work. I focus on
            full-stack applications, responsive frontend experiences, backend APIs, and AI-assisted
            development.
          </Text>
          <div className="flex flex-wrap gap-mono-small">
            <Link to="/contact">
              <Button variant="solid" size="sm">
                Let us talk
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="outline" size="sm">
                View projects
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 p-mono-loose dark:border-mono-grey-700">
          <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Work philosophy
          </Text>
          <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy
            responsibly.
          </Text>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            I use AI-assisted development as part of the workflow, but I keep planning, testing, and
            delivery responsible.
          </Text>
          <Link to="/contact">
            <Button variant="coalOutline" size="sm">
              <Icon name="mail" size={14} />
              Contact me
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
