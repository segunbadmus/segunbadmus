"use client";

/**
 * Contact form component with client-side validation and local preview submission.
 *
 * Provides accessible success/error feedback via alerts and toasts.
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToastManager } from "@/components/ui/toast";
import { PROFILE } from "@/lib/profile";
import { type ContactFormData, contactFormSchema } from "@/lib/schemas/contact";

/**
 * Contact form UI with validation and local submission feedback.
 *
 * @returns A fully accessible contact form.
 */
export function ContactForm() {
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [formErrorMessage, setFormErrorMessage] = useState("");
  const { add: addToast } = useToastManager();
  const idPrefix = useId();
  const fieldIds = useMemo(
    () => ({
      name: `${idPrefix}-name`,
      email: `${idPrefix}-email`,
      message: `${idPrefix}-message`,
      honeypot: `${idPrefix}-hp`,
    }),
    [idPrefix],
  );
  const formLoadTime = useRef(Date.now());
  const [honeypot, setHoneypot] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: ContactFormData) => {
    setFormStatus("idle");
    setFormErrorMessage("");

    try {
      const submission = {
        ...data,
        honeypot,
        formLoadTime: formLoadTime.current,
      };

      if (submission.honeypot.trim()) {
        reset();
        setHoneypot("");
        return;
      }

      await new Promise<void>((resolve) => window.setTimeout(resolve, 350));

      setFormStatus("success");
      setFormErrorMessage("");
      addToast({
        title: "Message ready!",
        description: "The form is working locally. Connect an API later if you want delivery.",
      });
      reset();
      setHoneypot("");
      formLoadTime.current = Date.now();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to prepare message";
      setFormStatus("error");
      setFormErrorMessage(message);
      addToast({
        title: "Error",
        description: message,
        type: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {formStatus === "success" && (
        <Alert
          role="status"
          aria-live="polite"
          className="border-emerald-200/70 bg-emerald-50/90 text-emerald-950 shadow-xs dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-50"
        >
          <CheckCircle2
            className="h-4 w-4 text-emerald-600 dark:text-emerald-300"
            aria-hidden="true"
          />
          <AlertTitle>Message Sent Successfully!</AlertTitle>
          <AlertDescription className="text-emerald-800/90 dark:text-emerald-200/90">
            Your message passed validation and the local form state is working.
          </AlertDescription>
        </Alert>
      )}

      {formStatus === "error" && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Failed to Send Message</AlertTitle>
          <AlertDescription>
            <p>{formErrorMessage || "Failed to prepare message"}</p>
            <p className="mt-2">
              Please try again. You can also send a message through{" "}
              <a
                href={PROFILE.socialUrls.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xs underline hover:text-red-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                LinkedIn
              </a>
              .
            </p>
          </AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
        aria-busy={isSubmitting}
      >
        {/* Honeypot field - hidden from users, catches bots. */}
        <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
          <label htmlFor={fieldIds.honeypot}>
            Leave this field empty
            <input
              type="text"
              id={fieldIds.honeypot}
              name="honeypot"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <div className="space-y-2">
          <Label htmlFor={fieldIds.name}>Name</Label>
          <Input
            id={fieldIds.name}
            type="text"
            placeholder="Your name..."
            {...register("name")}
            autoComplete="name"
            aria-describedby={errors.name ? `${fieldIds.name}-error` : undefined}
            aria-invalid={!!errors.name}
            disabled={isSubmitting}
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p id={`${fieldIds.name}-error`} className="text-sm text-red-500" aria-live="polite">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={fieldIds.email}>Email</Label>
          <Input
            id={fieldIds.email}
            type="email"
            placeholder="your.email@example.com..."
            {...register("email")}
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            aria-describedby={errors.email ? `${fieldIds.email}-error` : undefined}
            aria-invalid={!!errors.email}
            disabled={isSubmitting}
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p id={`${fieldIds.email}-error`} className="text-sm text-red-500" aria-live="polite">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={fieldIds.message}>Message</Label>
          <Textarea
            id={fieldIds.message}
            placeholder="Your message..."
            {...register("message")}
            autoComplete="off"
            aria-describedby={errors.message ? `${fieldIds.message}-error` : undefined}
            aria-invalid={!!errors.message}
            disabled={isSubmitting}
            rows={5}
            className={errors.message ? "border-red-500" : ""}
          />
          {errors.message && (
            <p id={`${fieldIds.message}-error`} className="text-sm text-red-500" aria-live="polite">
              {errors.message.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </Button>
      </form>
    </div>
  );
}
