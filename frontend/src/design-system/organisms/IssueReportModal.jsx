import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Label } from "../atoms/Label.jsx";
import { Select } from "../atoms/Select.jsx";
import { Text } from "../atoms/Text.jsx";
import { FormField } from "../molecules/FormField.jsx";
import { Modal } from "../molecules/Modal.jsx";
import { contentApi } from "../../services/api/content.api.js";

const issueReportSchema = z.object({
  issueType: z
    .enum(["bug", "ui", "broken_link", "performance", "security", "content", "other"])
    .default("bug"),
  title: z.string().trim().min(3, "Issue title must be at least 3 characters").max(200, "Issue title cannot exceed 200 characters"),
  description: z.string().trim().min(10, "Issue description must be at least 10 characters").max(4000, "Issue description cannot exceed 4000 characters"),
  affectedUrl: z.string().trim().max(500, "Affected URL cannot exceed 500 characters").optional(),
  reporterEmail: z.string().trim().email("Please provide a valid email address").max(254).optional().or(z.literal("")),
  screenshotUrl: z.string().trim().url("Screenshot URL must be a valid HTTP or HTTPS URL").max(2000).optional().or(z.literal(""))
});

const issueTypeOptions = [
  { value: "bug", label: "Bug" },
  { value: "ui", label: "UI or layout" },
  { value: "broken_link", label: "Broken link" },
  { value: "performance", label: "Performance" },
  { value: "security", label: "Security" },
  { value: "content", label: "Content" },
  { value: "other", label: "Other" }
];

export function IssueReportModal({ open, onClose }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(issueReportSchema),
    defaultValues: {
      issueType: "bug",
      title: "",
      description: "",
      affectedUrl: "",
      reporterEmail: "",
      screenshotUrl: ""
    }
  });

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setFormError("");
      return;
    }

    reset();
    setValue(
      "affectedUrl",
      typeof window !== "undefined" ? window.location.href : "",
      { shouldDirty: false }
    );
  }, [open, reset, setValue]);

  const onSubmit = async (values) => {
    setFormError("");
    try {
      const payload = {
        issueType: values.issueType,
        title: values.title,
        description: values.description,
        affectedUrl: values.affectedUrl || (typeof window !== "undefined" ? window.location.href : ""),
        reporterEmail: values.reporterEmail || undefined,
        screenshotUrl: values.screenshotUrl || undefined
      };

      await contentApi.createIssueReport(payload);
      setSubmitted(true);
      reset();
    } catch (error) {
      setFormError(error?.message || "Unable to submit the issue report. Please try again.");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Report a Problem"
      description="Let me know what is broken, confusing, or needs attention. Your report helps me improve the portfolio."
    >
      {submitted ? (
        <div className="flex flex-col items-center gap-space-3 py-space-3 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mono-coal-100 text-mono-coal-700 dark:bg-mono-coal-900/40 dark:text-mono-coal-200">
            <Icon name="check" size={24} />
          </span>
          <Text as="h3" scale={500} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Issue report submitted
          </Text>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            Thank you. I have received your report and will review it as soon as possible.
          </Text>
          <ThemeCtaButton
            type="button"
            variant="inverse"
            size="sm"
            pulse={false}
            showArrow={false}
            label="Close"
            onClick={onClose}
            data-no-reveal
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-3">
          <div className="flex flex-col gap-space-1">
            <Label htmlFor="issue-type" required>
              Issue type
            </Label>
            <Select id="issue-type" aria-invalid={errors.issueType ? "true" : undefined} {...register("issueType")}>
              {issueTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            {errors.issueType ? (
              <Text role="alert" scale={100} weight="medium" className="text-mono-coal-500">
                {errors.issueType.message}
              </Text>
            ) : null}
          </div>

          <FormField
            id="issue-title"
            label="Title"
            required
            placeholder="Short summary of the problem"
            error={errors.title?.message}
            inputProps={register("title")}
          />

          <FormField
            id="issue-description"
            label="Description"
            required
            multiline
            rows={5}
            placeholder="Steps to reproduce, expected behavior, and what happened instead."
            error={errors.description?.message}
            inputProps={register("description")}
          />

          <FormField
            id="issue-url"
            label="Affected URL"
            helperText="Optional. Defaults to the current page."
            placeholder="https://example.com/page"
            error={errors.affectedUrl?.message}
            inputProps={register("affectedUrl")}
          />

          <FormField
            id="issue-email"
            label="Email for updates"
            helperText="Optional. Used only to follow up on this report."
            type="email"
            placeholder="you@example.com"
            error={errors.reporterEmail?.message}
            inputProps={register("reporterEmail")}
          />

          <FormField
            id="issue-screenshot"
            label="Screenshot URL"
            helperText="Optional. Paste a direct image or screenshot URL."
            placeholder="https://example.com/screenshot.png"
            error={errors.screenshotUrl?.message}
            inputProps={register("screenshotUrl")}
          />

          {formError ? (
            <Text role="alert" scale={200} weight="medium" className="text-mono-coal-500">
              {formError}
            </Text>
          ) : null}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <ThemeCtaButton
              type="button"
              variant="inverse"
              size="sm"
              pulse={false}
              showArrow={false}
              label="Cancel"
              onClick={onClose}
              data-no-reveal
            />
            <ThemeCtaButton
              type="submit"
              variant="primary"
              size="sm"
              loading={isSubmitting}
              label="Submit report"
              data-no-reveal
            />
          </div>
        </form>
      )}
    </Modal>
  );
}

export default IssueReportModal;
