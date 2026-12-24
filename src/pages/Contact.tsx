import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Mail,
  MapPin,
  Phone,
  LoaderCircle,
} from "lucide-react";
import { companyContact, projects, services } from "../data/site";
import { configured, validateEnquiry } from "../utils/validation";
import type { Enquiry } from "../utils/validation";

const options = [
  ...services.map((service) => service.title),
  "Product demo",
  "Something else",
];
const empty: Enquiry = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};
const email = "support@zenvixtechnologies.in";

export default function Contact() {
  const [params] = useSearchParams();
  const demo = projects.find((project) => project.title === params.get("demo"));
  const requestedService = params.get("service") ?? "";
  const [form, setForm] = useState<Enquiry>(() => ({
    ...empty,
    service: demo
      ? "Product demo"
      : options.includes(requestedService)
        ? requestedService
        : "",
    message: demo
      ? "I would like to request a demo of " + demo.title + "."
      : "",
  }));
  const [errors, setErrors] = useState<Partial<Enquiry>>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [smsConsentError, setSmsConsentError] = useState("");
  const busy = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  function update(key: keyof Enquiry, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (key === "phone") setSmsConsentError("");
    if (status !== "sending") {
      setStatus("idle");
      setFeedback("");
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    setFeedback("");
    setStatus("idle");
    const problems = validateEnquiry(form, options);
    setErrors(problems);
    const consentProblem = smsConsent && !form.phone.trim()
      ? "Enter your mobile number to receive SMS messages."
      : "";
    setSmsConsentError(consentProblem);
    if (Object.keys(problems).length || consentProblem) {
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!configured(serviceId, templateId, publicKey)) {
      setStatus("error");
      setFeedback(
        "Email delivery is not configured. Please call " +
          companyContact.phone +
          " or email " +
          email +
          " directly.",
      );
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      await emailjs.send(
        serviceId.trim(),
        templateId.trim(),
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          phone: form.phone.trim() || "Not provided",
          service: form.service,
          message: form.message.trim(),
          sms_consent: smsConsent ? "Yes" : "No",
          sms_phone: smsConsent ? form.phone.trim() : "",
          sms_consent_timestamp: smsConsent ? new Date().toISOString() : "",
          sms_consent_source: smsConsent ? window.location.origin + window.location.pathname : "",
        },
        { publicKey: publicKey.trim() },
      );
      setStatus("success");
      setFeedback("Thanks for reaching out. Your message has been sent.");
      setForm(empty);
      setSmsConsent(false);
      setSmsConsentError("");
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn’t send your message. Please try again or email us directly.",
      );
    } finally {
      busy.current = false;
    }
  }
  const fieldError = (key: keyof Enquiry) =>
    errors[key] ? (
      <small id={key + "-error"} className="field-error">
        {errors[key]}
      </small>
    ) : null;
  const accessibility = (key: keyof Enquiry) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? key + "-error" : undefined,
  });
  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container">
          <span className="eyebrow">
            <i /> CONTACT US
          </span>
          <h1>
            Tell us what’s
            <br />
            <span className="gradient-text">on your mind.</span>
          </h1>
          <p>
            Let’s discuss your next software project, digital strategy or
            product demonstration.
          </p>
        </div>
      </section>
      <section className="section-pad contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>
              Good things
              <br />
              start with <em>hello.</em>
            </h2>
            <p className="muted">
              Share your goals and requirements. We’ll help you identify the
              right next step.
            </p>
            <a className="contact-detail" href={"mailto:" + email}>
              <span>
                <Mail />
              </span>
              <div>
                <small>EMAIL US</small>
                <b>{email}</b>
              </div>
              <ArrowUpRight />
            </a>
            <a
              className="contact-detail"
              href={"tel:" + companyContact.phone.replace(/\s/g, "")}
            >
              <span>
                <Phone />
              </span>
              <div>
                <small>CALL US</small>
                <b>{companyContact.phone}</b>
              </div>
              <ArrowUpRight />
            </a>
            <a
              className="contact-detail address-detail"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(companyContact.address + ", India")
              }
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <MapPin />
              </span>
              <div>
                <small>OUR ADDRESS</small>
                <b>{companyContact.address}</b>
              </div>
              <ArrowUpRight />
            </a>
          </div>
          <form
            className="contact-form"
            ref={formRef}
            onSubmit={submit}
            noValidate
            aria-busy={status === "sending"}
          >
            <div className="form-head">
              <span className="eyebrow">PROJECT ENQUIRY</span>
              <span className="form-required">* REQUIRED</span>
            </div>
            <fieldset
              disabled={status === "sending"}
              className="contact-fields"
            >
              <div className="form-row">
                <label>
                  Full name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    {...accessibility("name")}
                  />
                  {fieldError("name")}
                </label>
                <label>
                  Email address *
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    maxLength={254}
                    {...accessibility("email")}
                  />
                  {fieldError("email")}
                </label>
              </div>
              <label>
                Phone number (optional)
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+1 555 123 4567 or +91 00000 00000"
                  autoComplete="tel"
                  maxLength={20}
                  {...accessibility("phone")}
                />
                {fieldError("phone")}
              </label>
              <label>
                Service required *
                <select
                  name="service"
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  required
                  {...accessibility("service")}
                >
                  <option value="">Choose a service</option>
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                {fieldError("service")}
              </label>
              <label>
                Project description *
                <textarea
                  name="message"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Your goals, timeline and requirements…"
                  rows={5}
                  required
                  maxLength={4000}
                  {...accessibility("message")}
                />
                {fieldError("message")}
              </label>
              <label className="sms-consent">
                <span className="sms-consent-control">
                  <input
                    type="checkbox"
                    name="sms_consent"
                    checked={smsConsent}
                    onChange={(event) => {
                      setSmsConsent(event.target.checked);
                      setSmsConsentError("");
                    }}
                  />
                  <span>
                    I agree to receive SMS messages from Zenvix Technologies regarding my service enquiries, updates and follow-ups. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase.
                  </span>
                </span>
                {smsConsentError && (
                  <small className="field-error" role="alert">{smsConsentError}</small>
                )}
              </label>
            </fieldset>
            <button
              className="button submit-button"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  Sending… <LoaderCircle className="spinner" size={18} />
                </>
              ) : (
                <>
                  Send your enquiry <ArrowUpRight size={18} />
                </>
              )}
            </button>
            {feedback && (
              <div
                className={
                  "form-feedback " +
                  (status === "success" ? "success" : "error")
                }
                role={status === "error" ? "alert" : "status"}
              >
                {status === "success" ? <CheckCircle2 /> : <AlertCircle />}
                {feedback}
              </div>
            )}
            <p className="form-privacy">
              By submitting, you agree to our{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
