"use client";

import { Controller, useForm } from "react-hook-form";
import BtnArrow from "@/svg/BtnArrow";
import CourseSelect from "./CourseSelect";

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  course: string;
  city?: string;
  message?: string;
}

interface LeadFormProps {
  idPrefix: string;
  defaultCourse?: string;
  submitLabel: string;
  submitting: boolean;
  onSubmit: (data: LeadFormData) => void;
  /** Enquiry forms ask for city and an optional message; the brochure form does not. */
  withCityAndMessage?: boolean;
}

/**
 * Mobile, name, email and course fields shared by both lead popups; enquiry forms add
 * city and an optional message (withCityAndMessage).
 * Every field keeps a fixed slot for its error line, so validation
 * messages never change the form's height.
 */
export default function LeadForm({ idPrefix, defaultCourse, submitLabel, submitting, onSubmit, withCityAndMessage = false }: LeadFormProps) {
  const { register, control, handleSubmit, formState: { errors } } = useForm<LeadFormData>({
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", course: defaultCourse ?? "", city: "", message: "" },
  });

  const id = (field: string) => `${idPrefix}-${field}`;
  const err = (field: keyof LeadFormData) => (
    <p id={id(`${field}-error`)} className="lead-form__error" aria-live="polite">
      {errors[field]?.message ?? ""}
    </p>
  );

  return (
    <form className={`lead-form${withCityAndMessage ? " lead-form--enquiry" : ""}`} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="lead-form__field">
        <label htmlFor={id("phone")}>Mobile Number</label>
        <input
          id={id("phone")}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder={withCityAndMessage ? "10 digits" : "10-digit mobile number"}
          autoComplete="tel-national"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={id("phone-error")}
          {...register("phone", {
            required: "Mobile number is required",
            pattern: { value: /^[6-9][0-9]{9}$/, message: "Enter a valid 10-digit mobile number" },
          })}
          onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, ""); }}
        />
        {err("phone")}
      </div>

      <div className="lead-form__field">
        <label htmlFor={id("name")}>Full Name</label>
        <input
          id={id("name")}
          type="text"
          placeholder="Your name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={id("name-error")}
          {...register("name", {
            required: "Name is required",
            validate: (v) => {
              if (v.trim().length < 2) return "Name must be at least 2 characters";
              if (!/^[a-zA-Z\s]+$/.test(v)) return "Name should contain only letters";
              return true;
            },
          })}
          onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^a-zA-Z\s]/g, ""); }}
        />
        {err("name")}
      </div>

      <div className="lead-form__field">
        <label htmlFor={id("email")}>Email</label>
        <input
          id={id("email")}
          type="email"
          placeholder={withCityAndMessage ? "you@gmail.com" : "yourname@gmail.com"}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={id("email-error")}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Enter a valid email address" },
          })}
        />
        {err("email")}
      </div>

      {withCityAndMessage && (
        <div className="lead-form__field">
          <label htmlFor={id("city")}>City</label>
          <input
            id={id("city")}
            type="text"
            placeholder="Your city"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={id("city-error")}
            {...register("city", {
              validate: (v) => (v ?? "").trim().length >= 2 || "City is required",
            })}
          />
          {err("city")}
        </div>
      )}

      <div className="lead-form__field">
        <label htmlFor={id("course")}>Course</label>
        <Controller
          name="course"
          control={control}
          rules={{ required: "Please select a course" }}
          render={({ field, fieldState }) => (
            <CourseSelect
              id={id("course")}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              invalid={Boolean(fieldState.error)}
              describedBy={id("course-error")}
            />
          )}
        />
        {err("course")}
      </div>

      {withCityAndMessage && (
        <div className="lead-form__field">
          <label htmlFor={id("message")}>Message <span className="lead-form__optional">(optional)</span></label>
          <textarea id={id("message")} rows={2} placeholder="Anything you want us to know" {...register("message")} />
          <p className="lead-form__error" aria-hidden="true"></p>
        </div>
      )}

      <button type="submit" className="btn btn-two arrow-btn lead-form__submit" disabled={submitting}>
        {submitting ? "Please wait..." : submitLabel} {!submitting && <BtnArrow />}
      </button>
    </form>
  );
}
