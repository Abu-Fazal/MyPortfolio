import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString();
}

export default function AdminUsersPage() {
  const [params, setParams] = useState({ page: 1, limit: 10, search: "", status: "" });

  const query = useQuery({
    queryKey: ["admin-users", params],
    queryFn: () => adminApi.users(params)
  });

  const items = query.data?.items ?? [];
  const meta = query.data?.meta;

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Users Management"
        badge="AUDIENCE"
        description="View registered Google users and account activity. User management is read-only in this release."
      />

      <div className="grid gap-sushi-base md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="user-search">
            Search users
          </SushiText>
          <input
            id="user-search"
            type="search"
            value={params.search}
            onChange={(event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))}
            placeholder="Search name or email"
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
          />
        </div>
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="user-status">
            Status
          </SushiText>
          <select
            id="user-status"
            value={params.status}
            onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
          >
            <option value="">All statuses</option>
            <option value="active">active</option>
            <option value="blocked">blocked</option>
            <option value="deleted">deleted</option>
          </select>
        </div>
      </div>

      {query.isLoading ? (
        <SushiStateCard state="loading" title="Loading users" description="Fetching audience records." />
      ) : null}

      {query.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load users"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <SushiStateCard state="empty" title="No users found" description="Registered users will appear here." />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-sushi-base">
          <div className="overflow-x-auto rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sushi-grey-200 bg-sushi-grey-50 dark:border-sushi-grey-700 dark:bg-sushi-coal-700">
                  {["Name", "Email", "Status", "Last login", "Joined"].map((heading) => (
                    <th
                      key={heading}
                      className="px-sushi-base py-sushi-small text-sushi-100 font-sushi-semibold uppercase tracking-wider text-sushi-grey-500 dark:text-sushi-grey-300"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-sushi-grey-100 hover:bg-sushi-grey-50 dark:border-sushi-grey-800 dark:hover:bg-sushi-coal-700"
                  >
                    <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {user.name}
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {user.email}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiTag
                        tone={user.status === "active" ? "success" : user.status === "blocked" ? "warning" : "neutral"}
                      >
                        {user.status}
                      </SushiTag>
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(user.lastLoginAt)}
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(user.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SushiPagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(page) => setParams((previous) => ({ ...previous, page }))}
          />
        </div>
      ) : null}
    </section>
  );
}