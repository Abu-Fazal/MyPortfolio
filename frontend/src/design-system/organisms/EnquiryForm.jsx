import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";
import { FormField } from "../molecules/FormField.jsx";
import { contentApi } from "../../services/api/content.api.js";

const ENQUIRY_MESSAGE_MAX_LENGTH = 5000;

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (minimum 2 characters)").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  subject: z.string().trim().min(2, "Please enter a subject").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  phone: z.string().trim().max(40).optional(),
  inquiryType: z.string().optional(),
  budget: z.string().optional()
});

function appendMessageContext(message, contextLines) {
  const lines = (contextLines || [])
    .map((line) => String(line || "").trim().slice(0, 300))
    .filter(Boolean);

  if (lines.length === 0) {
    return message.slice(0, ENQUIRY_MESSAGE_MAX_LENGTH);
  }

  const suffix = `\n\n${lines.join("\n")}`;
  const availableLength = Math.max(0, ENQUIRY_MESSAGE_MAX_LENGTH - suffix.length);
  const baseMessage = message.slice(0, availableLength).trimEnd();
  return `${baseMessage}${suffix}`.slice(0, ENQUIRY_MESSAGE_MAX_LENGTH);
}

export function EnquiryForm({
  source = "contact",
  pageUrl = "",
  projectName = "",
  sourceRoute = "",
  showSubject = true,
  subjectDefaultValue = "",
  labels = {},
  messagePlaceholder = "Share the details about your project or enquiry...",
  submitLabel = "Send enquiry",
  formClassName = "",
  submitButtonClassName = "",
  includeProjectDetails = false,
  privacyNotice = "",
  useThemeCta = false,
  submitButtonVariant = "primary"
}) {
  const resolvedDefaultSubject = (
    subjectDefaultValue || (projectName ? `Project enquiry: ${projectName}` : "")
  ).trim().slice(0, 150);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", email: "", subject: resolvedDefaultSubject, message: "", phone: "", inquiryType: "Freelance Project", budget: "under5k" }
  });

  React.useEffect(() => {
    if (!showSubject && resolvedDefaultSubject) {
      setValue("subject", resolvedDefaultSubject, { shouldValidate: false });
    }
  }, [showSubject, resolvedDefaultSubject, setValue]);

  const [submitted, setSubmitted] = React.useState(false);
  const [formError, setFormError] = React.useState("");

  const onSubmit = async (values) => {
    setFormError("");
    try {
      const contextLines = [];
      if (includeProjectDetails) {
        contextLines.push(
          `Phone number: ${values.phone || "Not provided"}`,
          `Inquiry type: ${values.inquiryType || "Not selected"}`,
          `Project budget: ${values.budget || "Not selected"}`
        );
      }
      if (projectName) contextLines.push(`Project: ${projectName}`);
      if (sourceRoute) contextLines.push(`Source route: ${sourceRoute}`);

      await contentApi.createEnquiry({
        name: values.name,
        email: values.email,
        subject: (values.subject || resolvedDefaultSubject).trim().slice(0, 150),
        message: appendMessageContext(values.message.trim(), contextLines),
        source,
        pageUrl: String(pageUrl || "").trim().slice(0, 300)
      });
      reset();
      setSubmitted(true);
    } catch (error) {
      setFormError(
        error?.message || "Unable to submit your enquiry. Please try again or contact me directly."
      );
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-space-3 rounded-md border border-mono-coal-200 bg-mono-coal-50 p-space-6 dark:border-mono-coal-800 dark:bg-mono-coal-900/20">
        <div className="flex items-center gap-space-2 text-mono-coal-700 dark:text-mono-coal-200">
          <Icon name="check" size={20} />
          <Text as="h3" scale={500} weight="semibold">
            Enquiry received
          </Text>
        </div>
        <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
          Thank you. Your enquiry has been submitted successfully. I will get back to you at the email
          address you provided.
        </Text>
        <ThemeCtaButton
          type="button"
          variant="inverse"
          size="sm"
          pulse={false}
          label="Send another message"
          onClick={() => setSubmitted(false)}
          data-no-reveal
        />
      </div>
    );
  }

  return (
    <form className={`flex flex-col gap-space-3 ${formClassName}`.trim()} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-space-3 md:grid-cols-2">
        <FormField
          id="enquiry-name"
          label={labels.name || "Name"}
          required
          error={errors.name?.message}
          inputProps={register("name")}
          placeholder={labels.namePlaceholder || ""}
        />
        <FormField
          id="enquiry-email"
          label={labels.email || "Email"}
          required
          type="email"
          error={errors.email?.message}
          inputProps={register("email")}
          placeholder={labels.emailPlaceholder || ""}
        />
      </div>

      {includeProjectDetails ? (
        <>
          <div className="grid gap-space-3 md:grid-cols-2">
            <FormField id="enquiry-phone" label={labels.phone || "Phone Number"} inputProps={register("phone")} placeholder={labels.phonePlaceholder || "+1 (555) 000-0000"} />
            <FormField id="enquiry-subject" label={labels.subject || "Subject"} required error={errors.subject?.message} inputProps={register("subject")} placeholder={labels.subjectPlaceholder || "New SaaS Architecture / Freelance Inquiry"} />
          </div>
          <div className="grid gap-space-3 md:grid-cols-2">
            <div className="flex flex-col gap-space-1">
              <label htmlFor="enquiry-inquiry-type" className="font-serif text-[11px] uppercase tracking-wide text-on-surface">{labels.inquiryType || "Inquiry Type"}</label>
              <select id="enquiry-inquiry-type" {...register("inquiryType")} className="h-12 w-full border border-outline-variant bg-surface px-4 font-body-md text-on-surface focus:border-primary focus:outline-none">
                <option>Freelance Project</option><option>Technical Consultation</option><option>Business Inquiry</option><option>Workshop / Education</option>
              </select>
            </div>
            <div className="flex flex-col gap-space-1">
              <label htmlFor="enquiry-budget" className="font-serif text-[11px] uppercase tracking-wide text-on-surface">{labels.budget || "Project Budget"}</label>
              <select id="enquiry-budget" {...register("budget")} className="h-12 w-full border border-outline-variant bg-surface px-4 font-body-md text-on-surface focus:border-primary focus:outline-none">
                <option value="under5k">&lt; $5,000 USD</option><option value="5k-15k">$5,000 — $15,000 USD</option><option value="15k-30k">$15,000 — $30,000 USD</option><option value="30k+">$30,000+ USD</option>
              </select>
            </div>
          </div>
        </>
      ) : showSubject ? (
        <FormField
          id="enquiry-subject"
          label={labels.subject || "Subject"}
          required
          placeholder="Project type, role, or topic"
          error={errors.subject?.message}
          inputProps={register("subject")}
        />
      ) : (
        <input type="hidden" {...register("subject")} />
      )}

      <FormField
        id="enquiry-message"
        label={labels.message || "Message"}
        required
        multiline
        rows={5}
        placeholder={messagePlaceholder}
        error={errors.message?.message}
        inputProps={register("message")}
      />

      {formError ? (
        <Text
          as="p"
          scale={200}
          weight="medium"
          role="alert"
          className="text-error"
        >
          {formError}
        </Text>
      ) : null}

      {privacyNotice ? (
        <div className="flex flex-col items-start gap-space-3 pt-space-2 md:flex-row md:items-center md:justify-between">
          <p className="flex-1 font-body-sm text-on-surface-variant">{privacyNotice}</p>
          {useThemeCta ? (
            <ThemeCtaButton
              type="submit"
              variant={submitButtonVariant}
              size="lg"
              loading={isSubmitting}
              label={submitLabel}
              className="w-full shrink-0 md:w-auto"
              data-no-reveal
            />
          ) : (
            <Button type="submit" size="lg" loading={isSubmitting} className={submitButtonClassName}>{submitLabel}</Button>
          )}
        </div>
      ) : (
      <div>
        {useThemeCta ? (
          <ThemeCtaButton
            type="submit"
            variant={submitButtonVariant}
            size="lg"
            loading={isSubmitting}
            label={submitLabel}
            className="w-full sm:w-auto"
            data-no-reveal
          />
        ) : (
          <Button type="submit" size="lg" loading={isSubmitting} className={submitButtonClassName}>
            {submitLabel}
          </Button>
        )}
      </div>
      )}
    </form>
  );
}
