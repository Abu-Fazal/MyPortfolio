import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiFormField } from "../molecules/SushiFormField.jsx";
import { contentApi } from "../../services/api/content.api.js";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (minimum 2 characters)").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  subject: z.string().trim().min(2, "Please enter a subject").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000)
});

/**
 * Sushi Enquiry Form Organism with client-side validation, loading state, and
 * success/error feedback. Public enquiries are stored through the backend.
 */
export function SushiEnquiryForm({
  source = "contact",
  pageUrl = ""
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", email: "", subject: "", message: "" }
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
      <div className="flex flex-col items-start gap-sushi-base rounded-lg border border-sushi-teal-200 bg-sushi-teal-50 p-sushi-loose dark:border-sushi-teal-800 dark:bg-sushi-teal-900/20">
        <div className="flex items-center gap-sushi-small text-sushi-teal-700 dark:text-sushi-teal-200">
          <SushiIcon name="check" size={20} />
          <SushiText as="h3" scale={500} weight="semibold">
            Enquiry received
          </SushiText>
        </div>
        <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          Thank you. Your enquiry has been submitted successfully. I will get back to you at the email
          address you provided.
        </SushiText>
        <SushiButton variant="coalOutline" size="sm" onClick={() => setSubmitted(false)}>
          Send another message
        </SushiButton>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-sushi-base" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-sushi-base md:grid-cols-2">
        <SushiFormField
          id="enquiry-name"
          label="Name"
          required
          error={errors.name?.message}
          inputProps={register("name")}
        />
        <SushiFormField
          id="enquiry-email"
          label="Email"
          required
          type="email"
          error={errors.email?.message}
          inputProps={register("email")}
        />
      </div>

      <SushiFormField
        id="enquiry-subject"
        label="Subject"
        required
        placeholder="Project type, role, or topic"
        error={errors.subject?.message}
        inputProps={register("subject")}
      />

      <SushiFormField
        id="enquiry-message"
        label="Message"
        required
        multiline
        rows={5}
        placeholder="Share the details about your project or enquiry..."
        error={errors.message?.message}
        inputProps={register("message")}
      />

      {formError ? (
        <SushiText
          as="p"
          scale={200}
          weight="medium"
          role="alert"
          className="text-sushi-red-500"
        >
          {formError}
        </SushiText>
      ) : null}

      <div>
        <SushiButton type="submit" size="lg" loading={isSubmitting}>
          Send enquiry
        </SushiButton>
      </div>
    </form>
  );
}
