import React, { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiFormField } from "../../../design-system/molecules/SushiFormField.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiModal } from "../../../design-system/molecules/SushiModal.jsx";
import { SushiSelect } from "../../../design-system/atoms/SushiSelect.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiLabel } from "../../../design-system/atoms/SushiLabel.jsx";
import { adminApi } from "../../../services/api/admin.api.js";

const ARRAY_FIELDS = new Set(["features", "technologies", "tableOfContents"]);

function emptyForm(fields) {
  return Object.fromEntries(
    fields.map((field) => [field.name, field.type === "checkbox" ? false : ""])
  );
}

function formFromRecord(fields, record) {
  const result = {};
  for (const field of fields) {
    if (field.name === "coverImage") {
      result[field.name] = record.coverImage?.url || "";
    } else if (ARRAY_FIELDS.has(field.name)) {
      result[field.name] = Array.isArray(record[field.name]) ? record[field.name].join(", ") : "";
    } else if (field.type === "checkbox") {
      result[field.name] = Boolean(record[field.name]);
    } else {
      result[field.name] = record[field.name] ?? "";
    }
  }
  return result;
}

function payloadFromForm(fields, form) {
  const payload = {};

  for (const field of fields) {
    const value = form[field.name];

    if (field.type === "checkbox") {
      payload[field.name] = Boolean(value);
    } else if (field.name === "coverImage") {
      payload.coverImage = value
        ? { url: value, publicId: "", alt: "" }
        : {};
    } else if (ARRAY_FIELDS.has(field.name)) {
      payload[field.name] = String(value || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    } else if (field.type === "number") {
      payload[field.name] = value === "" ? undefined : Number(value);
    } else if (value === "") {
      payload[field.name] = ["category", "categoryId"].includes(field.name) ? null : value;
    } else {
      payload[field.name] = value;
    }
  }

  return payload;
}

export function AdminResourcePage({
  resourceKey = "admin-resource",
  title = "Resources",
  badge = "CMS",
  description = "",
  list,
  create,
  update,
  updateStatus,
  remove,
  fields = [],
  statusOptions = ["draft", "published", "archived"],
  columns = null,
  loadCategories = false,
  showHeader = true,
  emptyTitle = "No items yet",
  emptyDescription = "Create the first item to populate this module."
}) {
  const queryClient = useQueryClient();
  const [params, setParams] = useState({ page: 1, limit: 10, search: "", status: "" });
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(() => emptyForm(fields));
  const [formError, setFormError] = useState("");

  const itemsQuery = useQuery({
    queryKey: [resourceKey, params],
    queryFn: () => list(params)
  });

  const categoriesQuery = useQuery({
    queryKey: ["admin-categories"],
    queryFn: () => adminApi.categories(),
    enabled: loadCategories
  });

  const categories = categoriesQuery.data?.items ?? [];
  const items = itemsQuery.data?.items ?? [];
  const meta = itemsQuery.data?.meta;

  const createMutation = useMutation({
    mutationFn: (payload) => create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resourceKey] });
      setEditorOpen(false);
      setEditing(null);
      setFormError("");
    },
    onError: (error) => setFormError(error?.message || "Unable to create the item.")
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => update({ id, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resourceKey] });
      setEditorOpen(false);
      setEditing(null);
      setFormError("");
    },
    onError: (error) => setFormError(error?.message || "Unable to update the item.")
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => updateStatus({ id, status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [resourceKey] }),
    onError: (error) => window.alert(error?.message || "Unable to update status.")
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [resourceKey] }),
    onError: (error) => window.alert(error?.message || "Unable to archive the item.")
  });

  const resetFilters = () => setParams({ page: 1, limit: 10, search: "", status: "" });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm(fields));
    setFormError("");
    setEditorOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm(formFromRecord(fields, item));
    setFormError("");
    setEditorOpen(true);
  };

  const closeEditor = () => {
    if (createMutation.isPending || updateMutation.isPending) {
      return;
    }
    setEditorOpen(false);
    setEditing(null);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    if (editing) {
      updateMutation.mutate({ id: editing._id, payload: payloadFromForm(fields, form) });
      return;
    }

    createMutation.mutate(payloadFromForm(fields, form));
  };

  const setField = (name, value) => {
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const renderedColumns = useMemo(
    () =>
      columns || [
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        {
          key: "status",
          label: "Status",
          render: (item) => <SushiTag tone={statusTone(item.status)}>{item.status}</SushiTag>
        }
      ],
    [columns]
  );

  const renderField = (field) => {
    const commonProps = {
      id: `admin-${field.name}`,
      label: field.label || field.name,
      required: Boolean(field.required),
      error: "",
      inputProps: {
        value: form[field.name] ?? "",
        onChange: (event) =>
          setField(field.name, field.type === "checkbox" ? event.target.checked : event.target.value)
      }
    };

    if (field.type === "select") {
      const options = field.options || (field.name === "category" || field.name === "categoryId" ? categories : []) || [];
      return (
        <div key={field.name} className="flex flex-col gap-sushi-nano">
          <SushiLabel htmlFor={commonProps.id} required={field.required}>
            {field.label || field.name}
          </SushiLabel>
          <SushiSelect
            id={commonProps.id}
            value={form[field.name] ?? ""}
            onChange={(event) => setField(field.name, event.target.value)}
          >
            <option value="">{field.placeholder || "Select an option"}</option>
            {options.map((option) => {
              const value = typeof option === "object" ? option.value : option;
              const label = typeof option === "object" ? option.label : option;
              return (
                <option key={value} value={value}>
                  {label}
                </option>
              );
            })}
          </SushiSelect>
        </div>
      );
    }

    if (field.type === "textarea") {
      return (
        <SushiFormField
          key={field.name}
          id={commonProps.id}
          label={field.label || field.name}
          required={field.required}
          multiline
          rows={field.rows || 4}
          error=""
          inputProps={{
            value: form[field.name] ?? "",
            onChange: (event) => setField(field.name, event.target.value)
          }}
        />
      );
    }

    if (field.type === "checkbox") {
      return (
        <SushiFormField
          key={field.name}
          id={commonProps.id}
          label={field.label || field.name}
          inputProps={{
            type: "checkbox",
            checked: Boolean(form[field.name]),
            onChange: (event) => setField(field.name, event.target.checked)
          }}
        />
      );
    }

    return (
      <SushiFormField
        key={field.name}
        id={commonProps.id}
        label={field.label || field.name}
        required={field.required}
        type={field.type || "text"}
        placeholder={field.placeholder}
        helperText={field.helperText}
        error=""
        inputProps={{
          value: form[field.name] ?? "",
          onChange: (event) => setField(field.name, event.target.value)
        }}
      />
    );
  };

  return (
    <section className="flex flex-col gap-sushi-loose">
      {showHeader ? (
        <div className="flex flex-col gap-sushi-base md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-sushi-small">
            <SushiTag tone="exclusive">{badge}</SushiTag>
            <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              {title}
            </SushiText>
            {description ? (
              <SushiText scale={300} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
                {description}
              </SushiText>
            ) : null}
          </div>
          <SushiButton variant="solid" onClick={openCreate}>
            Create {title.replace(/s$/, "")}
          </SushiButton>
        </div>
      ) : null}

      <div className="flex flex-col gap-sushi-base lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-sushi-base md:grid-cols-[1fr_220px]">
          <SushiFormField
            id="admin-search"
            label="Search"
            placeholder="Search records"
            inputProps={{
              value: params.search,
              onChange: (event) => setParams((previous) => ({ ...previous, search: event.target.value, page: 1 }))
            }}
          />
          <div className="flex flex-col gap-sushi-nano">
            <SushiLabel htmlFor="admin-status-filter">Status</SushiLabel>
            <SushiSelect
              id="admin-status-filter"
              value={params.status}
              onChange={(event) => setParams((previous) => ({ ...previous, status: event.target.value, page: 1 }))}
            >
              <option value="">All statuses</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </SushiSelect>
          </div>
        </div>
        <SushiButton variant="coalOutline" size="sm" onClick={resetFilters}>
          Reset filters
        </SushiButton>
      </div>

      {itemsQuery.isLoading ? (
        <SushiStateCard
          state="loading"
          title="Loading records"
          description="Fetching the latest admin data."
        />
      ) : null}

      {itemsQuery.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load records"
          description="Check your admin session and try again."
          actionLabel="Retry"
          onAction={() => itemsQuery.refetch()}
        />
      ) : null}

      {itemsQuery.data && items.length === 0 ? (
        <SushiStateCard
          state="empty"
          title={emptyTitle}
          description={emptyDescription}
          actionLabel="Create item"
          onAction={openCreate}
        />
      ) : null}

      {itemsQuery.data && items.length > 0 ? (
        <div className="flex flex-col gap-sushi-base">
          <div className="overflow-x-auto rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sushi-grey-200 bg-sushi-grey-50 dark:border-sushi-grey-700 dark:bg-sushi-coal-700">
                  {renderedColumns.map((column) => (
                    <th
                      key={column.key}
                      className="px-sushi-base py-sushi-small text-sushi-100 font-sushi-semibold uppercase tracking-wider text-sushi-grey-500 dark:text-sushi-grey-300"
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-sushi-base py-sushi-small text-sushi-100 font-sushi-semibold uppercase tracking-wider text-sushi-grey-500 dark:text-sushi-grey-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-sushi-grey-100 transition-colors hover:bg-sushi-grey-50 dark:border-sushi-grey-800 dark:hover:bg-sushi-coal-700"
                  >
                    {renderedColumns.map((column) => (
                      <td
                        key={column.key}
                        className="px-sushi-base py-sushi-small align-middle text-sushi-coal-500 dark:text-white"
                      >
                        {column.render ? column.render(item) : item[column.key]}
                      </td>
                    ))}
                    <td className="px-sushi-base py-sushi-small align-middle">
                      <div className="flex flex-wrap items-center gap-sushi-nano">
                        <SushiSelect
                          aria-label={`Status for ${item.title || item.slug || item._id}`}
                          value={item.status}
                          onChange={(event) =>
                            statusMutation.mutate({ id: item._id, status: event.target.value })
                          }
                          disabled={statusMutation.isPending}
                          className="w-auto py-nano text-xs"
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </SushiSelect>
                        <SushiButton variant="outline" size="sm" onClick={() => openEdit(item)}>
                          Edit
                        </SushiButton>
                        <SushiButton
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            if (window.confirm("Archive this item?")) {
                              deleteMutation.mutate(item._id);
                            }
                          }}
                        >
                          Delete
                        </SushiButton>
                      </div>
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
        open={editorOpen}
        onClose={closeEditor}
        title={editing ? "Edit item" : "Create item"}
        description="Update the record and publish or archive it when ready."
      >
        <form className="flex flex-col gap-sushi-base" onSubmit={onSubmit}>
          {fields.map(renderField)}
          {formError ? (
            <SushiText role="alert" scale={200} weight="medium" className="text-sushi-red-500">
              {formError}
            </SushiText>
          ) : null}
          <div className="flex flex-wrap justify-end gap-sushi-small">
            <SushiButton variant="coalOutline" type="button" onClick={closeEditor}>
              Cancel
            </SushiButton>
            <SushiButton
              type="submit"
              loading={createMutation.isPending || updateMutation.isPending}
            >
              {editing ? "Save changes" : "Create"}
            </SushiButton>
          </div>
        </form>
      </SushiModal>
    </section>
  );
}

export default AdminResourcePage;