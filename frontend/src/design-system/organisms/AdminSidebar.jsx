import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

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

export function AdminSidebar({
  currentPath = "/admin",
  groups = DEFAULT_ADMIN_NAV_GROUPS,
  collapsed = false,
  onToggleCollapse,
  LinkComponent = "a"
}) {
  return (
    <aside
      aria-label="Admin Navigation"
      className={`flex flex-col border-b border-mono-grey-200 bg-white dark:border-mono-grey-800 dark:bg-mono-coal-600 lg:min-h-screen lg:border-b-0 lg:border-r ${
        collapsed ? "lg:w-20" : "lg:w-64"
      }`.trim()}
    >
      <div className="flex items-center justify-between border-b border-mono-grey-200 px-mono-base py-mono-base dark:border-mono-grey-800">
        <SidebarAnchor
          LinkComponent={LinkComponent}
          to="/admin"
          className="flex items-center gap-mono-small text-mono-coal-500 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-mono-md bg-mono-coal-500 text-white">
            <Icon name="shield" size={16} />
          </span>
          {!collapsed ? (
            <Text scale={300} weight="semibold">
              Admin Panel
            </Text>
          ) : null}
        </SidebarAnchor>

        {onToggleCollapse ? (
          <Button
            variant="textOnly"
            size="sm"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex"
          >
            <Icon name={collapsed ? "arrowRight" : "arrowLeft"} size={16} />
          </Button>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto p-mono-base">
        <div className="flex flex-col gap-mono-alone">
          {groups.map((section) => (
            <div key={section.group} className="flex flex-col gap-mono-mini">
              {!collapsed ? (
                <Text
                  scale={100}
                  weight="semibold"
                  className="px-mono-small uppercase tracking-wider text-mono-grey-400 dark:text-mono-grey-300"
                >
                  {section.group}
                </Text>
              ) : null}
              <ul className="flex flex-col gap-mono-mini">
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
                        className={`flex items-center gap-mono-small rounded-mono-md px-mono-small py-mono-small transition-all duration-200 ${
                          isActive
                            ? "bg-mono-coal-500 text-white shadow-mono-1"
                            : "text-mono-grey-500 hover:bg-mono-grey-100 hover:text-mono-coal-500 dark:text-mono-grey-300 dark:hover:bg-mono-grey-800 dark:hover:text-white"
                        }`}
                      >
                        <Icon name={item.icon} size={16} />
                        {!collapsed ? (
                          <Text scale={200} weight={isActive ? "semibold" : "medium"}>
                            {item.label}
                          </Text>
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
