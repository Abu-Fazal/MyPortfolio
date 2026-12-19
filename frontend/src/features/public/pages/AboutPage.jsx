import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";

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
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <section className="flex flex-col gap-sushi-base">
        <SushiTag tone="exclusive">About</SushiTag>
        <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Learn more about my work and teaching
        </SushiText>
        <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          I am Abu Fazal, a Full Stack Developer, Freelance Builder, and Tech Educator. I build web
          applications, work on freelance projects, and teach computer fundamentals and web
          development at Jamia Academy.
        </SushiText>
      </section>

      <section className="grid gap-sushi-loose md:grid-cols-2" aria-labelledby="journey-title">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" id="journey-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Professional journey
          </SushiText>
          <ol className="flex flex-col gap-sushi-small">
            <li className="flex flex-col gap-sushi-nano">
              <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                Started with the basics
              </SushiText>
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                My development journey began with HTML and CSS, and I gradually developed an interest
                in frontend and full-stack development.
              </SushiText>
            </li>
            <li className="flex flex-col gap-sushi-nano">
              <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                Building real projects
              </SushiText>
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                I focused on planning, UI/UX, implementation, testing, and deployment through
                projects such as Sabr Studio, Jamia Academy, and Unite for Nation.
              </SushiText>
            </li>
            <li className="flex flex-col gap-sushi-nano">
              <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
                Teaching and building
              </SushiText>
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                Alongside development, I teach computer fundamentals and web development, helping
                learners understand programming concepts and build practical web projects.
              </SushiText>
            </li>
          </ol>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Skills and expertise
          </SushiText>
          <div className="flex flex-col gap-sushi-base">
            {skillGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-sushi-nano">
                <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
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
        </div>
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="teaching-title">
        <SushiText as="h2" id="teaching-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Tech Educator at Jamia Academy
        </SushiText>
        <SushiText scale={400} weight="medium" className="text-sushi-coal-500 dark:text-white">
          Computer fundamentals and web development instructor
        </SushiText>
        <SushiText scale={300} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          I teach basic and advanced computer concepts, HTML, CSS, JavaScript, and practical website
          development. The goal is to help learners understand programming ideas and build practical
          projects of their own.
        </SushiText>
        <div className="flex flex-wrap gap-sushi-nano">
          {["Basic computer concepts", "Advanced computer concepts", "Web development", "HTML", "CSS", "JavaScript", "Practical projects"].map((item) => (
            <SushiTag key={item} tone="info">
              {item}
            </SushiTag>
          ))}
        </div>
      </section>

      <section className="grid gap-sushi-loose md:grid-cols-2" aria-labelledby="direction-title">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" id="direction-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Career direction
          </SushiText>
          <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            I am open to full-time roles, internships, and freelance web development work. I focus on
            full-stack applications, responsive frontend experiences, backend APIs, and AI-assisted
            development.
          </SushiText>
          <div className="flex flex-wrap gap-sushi-small">
            <Link to="/contact">
              <SushiButton variant="solid" size="sm">
                Let us talk
              </SushiButton>
            </Link>
            <Link to="/work">
              <SushiButton variant="outline" size="sm">
                View projects
              </SushiButton>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Work philosophy
          </SushiText>
          <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy
            responsibly.
          </SushiText>
          <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            I use AI-assisted development as part of the workflow, but I keep planning, testing, and
            delivery responsible.
          </SushiText>
          <Link to="/contact">
            <SushiButton variant="coalOutline" size="sm">
              <SushiIcon name="mail" size={14} />
              Contact me
            </SushiButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
