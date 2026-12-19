import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiModal } from "../../../design-system/molecules/SushiModal.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiSelect } from "../../../design-system/atoms/SushiSelect.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

const statusOptions = ["new", "in_progress", "resolved", "rejected"];

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}

export default function AdminEnquiriesPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState(null);
  const [params, setParams] = useState({ page: 1, limit: 10, search: "", status: "" });

  const query = useQuery({
    queryKey: ["admin-enquiries", params],
    queryFn: () => adminApi.enquiries(params)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }) => adminApi.updateEnquiry(id, { status }),
    onSuccess: (_data, variables) => {
      setSelected((previous) => (previous ? { ...previous, status: variables.status } : previous));
      queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
    },
    onError: (error) => window.alert(error?.message || "Unable to update enquiry.")
  });

  const items = query.data?.items ?? [];
  const meta = query.data?.meta;

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Enquiries Management"
        badge="INBOX"
        description="Review project and contact enquiries, then update their workflow status."
      />

      <div className="grid gap-sushi-base md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="enquiry-search">
            Search enquiries
          </SushiText>
          <input
            id="enquiry-search"
            type="search"
            value={params.search}
            onChange={(event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))}
            placeholder="Search name, email, subject, or message"
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
          />
        </div>
        <div className="flex flex-col gap-sushi-nano">
          <SushiText as="label" scale={200} weight="medium" htmlFor="enquiry-status">
            Status
          </SushiText>
          <select
            id="enquiry-status"
            value={params.status}
            onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            className="w-full rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
          >
            <option value="">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {query.isLoading ? (
        <SushiStateCard state="loading" title="Loading enquiries" description="Fetching the inbox." />
      ) : null}

      {query.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load enquiries"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <SushiStateCard state="empty" title="No enquiries found" description="New submissions will appear here." />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-sushi-base">
          <div className="overflow-x-auto rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sushi-grey-200 bg-sushi-grey-50 dark:border-sushi-grey-700 dark:bg-sushi-coal-700">
                  {["Name", "Subject", "Source", "Status", "Received", "Actions"].map((heading) => (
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
                {items.map((enquiry) => (
                  <tr
                    key={enquiry._id}
                    className="border-b border-sushi-grey-100 align-top hover:bg-sushi-grey-50 dark:border-sushi-grey-800 dark:hover:bg-sushi-coal-700"
                  >
                    <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {enquiry.name}
                      <SushiText scale={100} className="block text-sushi-grey-400 dark:text-sushi-grey-300">
                        {enquiry.email}
                      </SushiText>
                    </td>
                    <td className="max-w-[320px] px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                      {enquiry.subject}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiTag tone="info">{enquiry.source}</SushiTag>
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiSelect
                        aria-label="Enquiry status"
                        value={enquiry.status}
                        onChange={(event) =>
                          updateMutation.mutate({ id: enquiry._id, status: event.target.value })
                        }
                        disabled={updateMutation.isPending}
                        className="w-auto py-nano text-xs"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </SushiSelect>
                    </td>
                    <td className="px-sushi-base py-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                      {formatDate(enquiry.createdAt)}
                    </td>
                    <td className="px-sushi-base py-sushi-small">
                      <SushiButton variant="outline" size="sm" onClick={() => setSelected(enquiry)}>
                        View
                      </SushiButton>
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

      <SushiModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.subject || "Enquiry details"}
        description={selected ? `Received ${formatDate(selected.createdAt)}` : ""}
      >
        {selected ? (
          <div className="flex flex-col gap-sushi-base">
            <div className="flex flex-wrap items-center gap-sushi-small">
              <SushiTag tone="info">{selected.source}</SushiTag>
              <SushiTag tone={selected.status === "resolved" ? "success" : "warning"}>
                {selected.status}
              </SushiTag>
            </div>
            <SushiText scale={300} className="text-sushi-coal-500 dark:text-white">
              {selected.name} · {selected.email}
            </SushiText>
            <div className="whitespace-pre-wrap rounded-lg bg-sushi-grey-50 p-sushi-base text-sushi-coal-500 dark:bg-sushi-coal-700 dark:text-white">
              {selected.message}
            </div>
            {selected.pageUrl ? (
              <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                Page: {selected.pageUrl}
              </SushiText>
            ) : null}
            <div className="flex flex-col gap-sushi-small border-t border-sushi-grey-200 pt-sushi-base dark:border-sushi-grey-700">
              <SushiText as="label" scale={200} weight="medium" htmlFor="enquiry-modal-status">
                Update status
              </SushiText>
              <div className="flex flex-wrap items-center gap-sushi-small">
                <select
                  id="enquiry-modal-status"
                  value={selected.status}
                  onChange={(event) =>
                    updateMutation.mutate({ id: selected._id, status: event.target.value })
                  }
                  className="rounded border border-sushi-grey-200 bg-white px-sushi-base py-sushi-small text-sushi-coal-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 dark:text-white"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <SushiButton variant="solid" size="sm" onClick={() => setSelected(null)}>
                  Close
                </SushiButton>
              </div>
            </div>
          </div>
        ) : null}
      </SushiModal>
    </section>
  );
}