import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";
import { FormField } from "../molecules/FormField.jsx";
import { contentApi } from "../../services/api/content.api.js";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (minimum 2 characters)").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  subject: z.string().trim().min(2, "Please enter a subject").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000)
});

export function EnquiryForm({
  source = "contact",
  pageUrl = "",
  showSubject = true,
  subjectDefaultValue = "",
  labels = {},
  messagePlaceholder = "Share the details about your project or enquiry...",
  submitLabel = "Send enquiry",
  formClassName = "",
  submitButtonClassName = ""
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", email: "", subject: subjectDefaultValue, message: "" }
  });

  const [submitted, setSubmitted] = React.useState(false);
  const [formError, setFormError] = React.useState("");

  const onSubmit = async (values) => {
    setFormError("");
    try {
      await contentApi.createEnquiry({ ...values, source, pageUrl });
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
      <div className="flex flex-col items-start gap-mono-base rounded-mono-lg border border-mono-coal-200 bg-mono-coal-50 p-mono-loose dark:border-mono-coal-800 dark:bg-mono-coal-900/20">
        <div className="flex items-center gap-mono-small text-mono-coal-700 dark:text-mono-coal-200">
          <Icon name="check" size={20} />
          <Text as="h3" scale={500} weight="semibold">
            Enquiry received
          </Text>
        </div>
        <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
          Thank you. Your enquiry has been submitted successfully. I will get back to you at the email
          address you provided.
        </Text>
        <Button variant="coalOutline" size="sm" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form className={`flex flex-col gap-mono-base ${formClassName}`.trim()} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-mono-base md:grid-cols-2">
        <FormField
          id="enquiry-name"
          label={labels.name || "Name"}
          required
          error={errors.name?.message}
          inputProps={register("name")}
        />
        <FormField
          id="enquiry-email"
          label={labels.email || "Email"}
          required
          type="email"
          error={errors.email?.message}
          inputProps={register("email")}
        />
      </div>

      {showSubject ? (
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
          className="text-mono-coal-500"
        >
          {formError}
        </Text>
      ) : null}

      <div>
          <Button type="submit" size="lg" loading={isSubmitting} className={submitButtonClassName}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
