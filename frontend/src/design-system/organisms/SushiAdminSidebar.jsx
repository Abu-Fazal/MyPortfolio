import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

export const DEFAULT_ADMIN_NAV_GROUPS = Object.freeze([
  {
    group: "Dashboard",
    items: [{ label: "Overview", to: "/admin", icon: "sparkles" }]
  },
  {
    group: "Content Management",
    items: [
      { label: "Projects", to: "/admin/projects", icon: "folderOpen" },
      { label: "Journal & Resources", to: "/admin/journal", icon: "fileText" },
      { label: "Comments", to: "/admin/comments", icon: "message" }
    ]
  },
  {
    group: "Communication",
    items: [{ label: "Enquiries", to: "/admin/enquiry", icon: "mail" }]
  },
  {
    group: "User Management",
    items: [{ label: "Users", to: "/admin/users", icon: "user" }]
  },
  {
    group: "Media",
    items: [{ label: "Media Library", to: "/admin/media", icon: "bookmark" }]
  },
  {
    group: "Monitoring & Reports",
    items: [
      { label: "Analytics", to: "/admin/analytics", icon: "star" },
      { label: "Issue Reports", to: "/admin/issue-reports", icon: "alert" },
      { label: "Activity History", to: "/admin/history", icon: "fileText" }
    ]
  },
  {
    group: "Settings",
    items: [{ label: "Account", to: "/admin/account", icon: "settings" }]
  }
]);

function SidebarAnchor({ LinkComponent = "a", to, className = "", children }) {
  if (LinkComponent === "a") {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }

  return (
    <LinkComponent to={to} className={className}>
      {children}
    </LinkComponent>
  );
}

/**
 * Sushi Admin Sidebar Organism implementing grouped navigation and active-route highlighting.
 */
export function SushiAdminSidebar({
  currentPath = "/admin",
  groups = DEFAULT_ADMIN_NAV_GROUPS,
  collapsed = false,
  onToggleCollapse,
  LinkComponent = "a"
}) {
  return (
    <aside
      aria-label="Admin Navigation"
      className={`flex flex-col border-b border-sushi-grey-200 bg-white dark:border-sushi-grey-800 dark:bg-sushi-coal-600 lg:min-h-screen lg:border-b-0 lg:border-r ${
        collapsed ? "lg:w-20" : "lg:w-64"
      }`.trim()}
    >
      <div className="flex items-center justify-between border-b border-sushi-grey-200 px-sushi-base py-sushi-base dark:border-sushi-grey-800">
        <SidebarAnchor
          LinkComponent={LinkComponent}
          to="/admin"
          className="flex items-center gap-sushi-small text-sushi-coal-500 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-sushi-red-500 text-white">
            <SushiIcon name="shield" size={16} />
          </span>
          {!collapsed ? (
            <SushiText scale={300} weight="semibold">
              Admin Panel
            </SushiText>
          ) : null}
        </SidebarAnchor>

        {onToggleCollapse ? (
          <SushiButton
            variant="textOnly"
            size="sm"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex"
          >
            <SushiIcon name={collapsed ? "arrowRight" : "arrowLeft"} size={16} />
          </SushiButton>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto p-sushi-base">
        <div className="flex flex-col gap-sushi-loose">
          {groups.map((section) => (
            <div key={section.group} className="flex flex-col gap-sushi-nano">
              {!collapsed ? (
                <SushiText
                  scale={100}
                  weight="semibold"
                  className="px-sushi-small uppercase tracking-wider text-sushi-grey-400 dark:text-sushi-grey-300"
                >
                  {section.group}
                </SushiText>
              ) : null}
              <ul className="flex flex-col gap-sushi-nano">
                {section.items.map((item) => {
                  const isActive =
                    item.to === "/admin"
                      ? currentPath === "/admin"
                      : currentPath === item.to || currentPath.startsWith(`${item.to}/`);

                  return (
                    <li key={item.to}>
                      <SidebarAnchor
                        LinkComponent={LinkComponent}
                        to={item.to}
                        className={`flex items-center gap-sushi-small rounded px-sushi-small py-sushi-small transition-colors ${
                          isActive
                            ? "bg-sushi-red-500 text-white shadow-sushi-1"
                            : "text-sushi-grey-500 hover:bg-sushi-grey-100 hover:text-sushi-coal-500 dark:text-sushi-grey-300 dark:hover:bg-sushi-grey-800 dark:hover:text-white"
                        }`}
                      >
                        <SushiIcon name={item.icon} size={16} />
                        {!collapsed ? (
                          <SushiText scale={200} weight={isActive ? "semibold" : "medium"}>
                            {item.label}
                          </SushiText>
                        ) : null}
                      </SidebarAnchor>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
}
