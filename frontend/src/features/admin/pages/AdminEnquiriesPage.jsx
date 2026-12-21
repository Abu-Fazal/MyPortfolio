import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Modal } from "../../../design-system/molecules/Modal.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { Select } from "../../../design-system/atoms/Select.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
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
    <section className="flex flex-col gap-mono-loose">
      <AdminPageHeader
        title="Enquiries Management"
        badge="INBOX"
        description="Review project and contact enquiries, then update their workflow status."
      />

      <div className="grid gap-mono-base md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-mono-nano">
          <Text as="label" scale={200} weight="medium" htmlFor="enquiry-search">
            Search enquiries
          </Text>
          <input
            id="enquiry-search"
            type="search"
            value={params.search}
            onChange={(event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))}
            placeholder="Search name, email, subject, or message"
            className="w-full rounded border border-mono-grey-200 bg-white px-mono-base py-mono-small text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
          />
        </div>
        <div className="flex flex-col gap-mono-nano">
          <Text as="label" scale={200} weight="medium" htmlFor="enquiry-status">
            Status
          </Text>
          <select
            id="enquiry-status"
            value={params.status}
            onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            className="w-full rounded border border-mono-grey-200 bg-white px-mono-base py-mono-small text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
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
        <StateCard state="loading" title="Loading enquiries" description="Fetching the inbox." />
      ) : null}

      {query.isError ? (
        <StateCard
          state="error"
          title="Unable to load enquiries"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => query.refetch()}
        />
      ) : null}

      {query.data && items.length === 0 ? (
        <StateCard state="empty" title="No enquiries found" description="New submissions will appear here." />
      ) : null}

      {query.data && items.length > 0 ? (
        <div className="flex flex-col gap-mono-base">
          <div className="overflow-x-auto rounded-lg border border-mono-grey-200 bg-white shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-mono-grey-200 bg-mono-grey-50 dark:border-mono-grey-700 dark:bg-mono-coal-700">
                  {["Name", "Subject", "Source", "Status", "Received", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      className="px-mono-base py-mono-small text-mono-100 font-mono-semibold uppercase tracking-wider text-mono-grey-500 dark:text-mono-grey-300"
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
                    className="border-b border-mono-grey-100 align-top hover:bg-mono-grey-50 dark:border-mono-grey-800 dark:hover:bg-mono-coal-700"
                  >
                    <td className="px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                      {enquiry.name}
                      <Text scale={100} className="block text-mono-grey-400 dark:text-mono-grey-300">
                        {enquiry.email}
                      </Text>
                    </td>
                    <td className="max-w-[320px] px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                      {enquiry.subject}
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Tag tone="info">{enquiry.source}</Tag>
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Select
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
                      </Select>
                    </td>
                    <td className="px-mono-base py-mono-small text-mono-grey-400 dark:text-mono-grey-300">
                      {formatDate(enquiry.createdAt)}
                    </td>
                    <td className="px-mono-base py-mono-small">
                      <Button variant="outline" size="sm" onClick={() => setSelected(enquiry)}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(page) => setParams((previous) => ({ ...previous, page }))}
          />
        </div>
      ) : null}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.subject || "Enquiry details"}
        description={selected ? `Received ${formatDate(selected.createdAt)}` : ""}
      >
        {selected ? (
          <div className="flex flex-col gap-mono-base">
            <div className="flex flex-wrap items-center gap-mono-small">
              <Tag tone="info">{selected.source}</Tag>
              <Tag tone={selected.status === "resolved" ? "success" : "warning"}>
                {selected.status}
              </Tag>
            </div>
            <Text scale={300} className="text-mono-coal-500 dark:text-white">
              {selected.name} · {selected.email}
            </Text>
            <div className="whitespace-pre-wrap rounded-lg bg-mono-grey-50 p-mono-base text-mono-coal-500 dark:bg-mono-coal-700 dark:text-white">
              {selected.message}
            </div>
            {selected.pageUrl ? (
              <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
                Page: {selected.pageUrl}
              </Text>
            ) : null}
            <div className="flex flex-col gap-mono-small border-t border-mono-grey-200 pt-mono-base dark:border-mono-grey-700">
              <Text as="label" scale={200} weight="medium" htmlFor="enquiry-modal-status">
                Update status
              </Text>
              <div className="flex flex-wrap items-center gap-mono-small">
                <select
                  id="enquiry-modal-status"
                  value={selected.status}
                  onChange={(event) =>
                    updateMutation.mutate({ id: selected._id, status: event.target.value })
                  }
                  className="rounded border border-mono-grey-200 bg-white px-mono-base py-mono-small text-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <Button variant="solid" size="sm" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
