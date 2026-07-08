"use client";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Store,
  UserRound,
  Video,
} from "lucide-react";
import {
  FormEvent,
  useState,
} from "react";

const projectTypes = [
  "Living room",
  "Dining room",
  "Bedroom",
  "Home office",
  "Full home",
  "Other",
];

const consultations = [
  {
    value: "In store",
    title: "In store",
    copy: "Meet our design team inside the showroom.",
    icon: Store,
  },
  {
    value: "Video consultation",
    title: "Video call",
    copy: "A private consultation from wherever you are.",
    icon: Video,
  },
  {
    value: "At home",
    title: "At home",
    copy: "Discuss the space directly inside your home.",
    icon: Home,
  },
];

export function FrontendForm({
  kind = "contact",
  submitLabel = "Send enquiry",
}: {
  kind?: "contact" | "design";
  submitLabel?: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();
  }

  if (submitted) {
    return (
      <SuccessState
        kind={kind}
        onReset={() => setSubmitted(false)}
      />
    );
  }

  if (kind === "design") {
    return (
      <DesignConsultationForm
        onSubmit={handleSubmit}
        submitLabel={submitLabel}
      />
    );
  }

  return (
    <ContactForm
      onSubmit={handleSubmit}
      submitLabel={submitLabel}
    />
  );
}

function DesignConsultationForm({
  onSubmit,
  submitLabel,
}: {
  onSubmit: (
    event: FormEvent<HTMLFormElement>
  ) => void;
  submitLabel: string;
}) {
  const [projectType, setProjectType] =
    useState("");

  const [consultation, setConsultation] =
    useState("");

  const [message, setMessage] = useState("");

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-12"
    >
      {/* STEP 01 */}

      <FormSection
        number="01"
        title="About you"
        copy="First, tell us how we can reach you."
      >
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          <PremiumField
            label="First name"
            name="firstName"
            icon={UserRound}
            placeholder="Your first name"
            required
          />

          <PremiumField
            label="Last name"
            name="lastName"
            icon={UserRound}
            placeholder="Your last name"
            required
          />

          <PremiumField
            label="Email address"
            name="email"
            type="email"
            icon={Mail}
            placeholder="name@email.com"
            required
          />

          <PremiumField
            label="Phone number"
            name="phone"
            type="tel"
            icon={Phone}
            placeholder="+91 00000 00000"
            required
          />

          <div className="sm:col-span-2">
            <PremiumField
              label="City"
              name="city"
              icon={MapPin}
              placeholder="Where is your project located?"
            />
          </div>
        </div>
      </FormSection>

      {/* STEP 02 */}

      <FormSection
        number="02"
        title="Your space"
        copy="Choose the area you would like us to help shape."
      >
        <input
          type="hidden"
          name="projectType"
          value={projectType}
        />

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {projectTypes.map((project) => {
            const selected =
              projectType === project;

            return (
              <button
                key={project}
                type="button"
                onClick={() =>
                  setProjectType(project)
                }
                className={`group relative min-h-[100px] overflow-hidden border p-4 text-left transition duration-300 sm:min-h-[115px] sm:p-5 ${
                  selected
                    ? "border-black bg-black text-white"
                    : "border-black/10 bg-white/45 hover:border-black hover:bg-white"
                }`}
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border transition ${
                        selected
                          ? "border-white bg-white text-black"
                          : "border-black/15"
                      }`}
                    >
                      {selected && (
                        <Check
                          size={12}
                          strokeWidth={2}
                        />
                      )}
                    </span>

                    <span
                      className={`text-[9px] uppercase tracking-[0.18em] ${
                        selected
                          ? "text-white/40"
                          : "text-black/30"
                      }`}
                    >
                      Select
                    </span>
                  </div>

                  <p className="text-sm font-medium tracking-[-0.01em]">
                    {project}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <select
          required
          aria-label="Project type"
          value={projectType}
          onChange={(event) =>
            setProjectType(event.target.value)
          }
          className="sr-only"
        >
          <option value="">
            Select a project
          </option>

          {projectTypes.map((project) => (
            <option
              key={project}
              value={project}
            >
              {project}
            </option>
          ))}
        </select>
      </FormSection>

      {/* STEP 03 */}

      <FormSection
        number="03"
        title="How should we meet?"
        copy="Select the consultation format that feels most useful."
      >
        <input
          type="hidden"
          name="consultation"
          value={consultation}
        />

        <div className="grid gap-3 md:grid-cols-3">
          {consultations.map(
            ({
              value,
              title,
              copy,
              icon: Icon,
            }) => {
              const selected =
                consultation === value;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setConsultation(value)
                  }
                  className={`group min-h-[190px] border p-5 text-left transition duration-300 sm:p-6 ${
                    selected
                      ? "border-black bg-black text-white"
                      : "border-black/10 bg-white/40 hover:-translate-y-1 hover:border-black hover:bg-white hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-5">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-full border transition ${
                        selected
                          ? "border-white/20 bg-white/10"
                          : "border-black/10 bg-[#eeeae1]"
                      }`}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.4}
                      />
                    </span>

                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border ${
                        selected
                          ? "border-white bg-white text-black"
                          : "border-black/15"
                      }`}
                    >
                      {selected && (
                        <Check
                          size={12}
                          strokeWidth={2}
                        />
                      )}
                    </span>
                  </div>

                  <h4 className="mt-8 text-xl font-medium tracking-[-0.025em]">
                    {title}
                  </h4>

                  <p
                    className={`mt-3 text-xs leading-5 ${
                      selected
                        ? "text-white/55"
                        : "text-black/45"
                    }`}
                  >
                    {copy}
                  </p>
                </button>
              );
            }
          )}
        </div>

        <select
          required
          aria-label="Preferred consultation"
          value={consultation}
          onChange={(event) =>
            setConsultation(event.target.value)
          }
          className="sr-only"
        >
          <option value="">
            Select consultation type
          </option>

          {consultations.map(
            ({ value }) => (
              <option
                key={value}
                value={value}
              >
                {value}
              </option>
            )
          )}
        </select>
      </FormSection>

      {/* STEP 04 */}

      <FormSection
        number="04"
        title="Tell us the story"
        copy="A few details about the room help us prepare a better first conversation."
      >
        <div className="relative">
          <div className="mb-3 flex items-center justify-between gap-5">
            <label
              htmlFor="message"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-black/45"
            >
              Your project brief
            </label>

            <span className="text-[10px] text-black/30">
              {message.length}/1000
            </span>
          </div>

          <div className="relative border border-black/10 bg-white/50 transition duration-300 focus-within:border-black focus-within:bg-white">
            <MessageSquareText
              size={18}
              strokeWidth={1.4}
              className="absolute left-5 top-6 text-black/35"
            />

            <textarea
              id="message"
              name="message"
              required
              maxLength={1000}
              rows={8}
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              className="min-h-[220px] w-full resize-none bg-transparent py-5 pl-14 pr-5 text-sm leading-7 outline-none placeholder:text-black/28"
              placeholder="Tell us about the room, approximate size, how you use the space, the atmosphere you would like to create and what is not working today..."
            />
          </div>
        </div>
      </FormSection>

      {/* SUBMIT AREA */}

      <div className="border-t border-black/10 pt-8">
        <label className="flex cursor-pointer items-start gap-4">
          <input
            required
            type="checkbox"
            className="peer sr-only"
          />

          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-black/20 bg-white transition peer-checked:border-black peer-checked:bg-black peer-checked:text-white">
            <Check
              size={12}
              strokeWidth={2}
            />
          </span>

          <span className="max-w-xl text-xs leading-5 text-black/50">
            I agree that Atelier Nord may use these details to
            respond to my design consultation request.
          </span>
        </label>

        <button
          type="submit"
          className="group mt-8 flex min-h-[68px] w-full items-center justify-between bg-black px-6 text-left text-white transition duration-300 hover:bg-[#2d302c] sm:px-8"
        >
          <div>
            <span className="block text-sm font-medium">
              {submitLabel}
            </span>

            <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-white/40">
              Begin the conversation
            </span>
          </div>

          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 transition duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-black">
            <ArrowRight
              size={17}
              strokeWidth={1.5}
            />
          </span>
        </button>
      </div>
    </form>
  );
}

function FormSection({
  number,
  title,
  copy,
  children,
}: {
  number: string;
  title: string;
  copy: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-7 flex items-start gap-5">
        <span className="mt-1 text-[9px] font-medium tracking-[0.2em] text-black/30">
          {number}
        </span>

        <div>
          <h4 className="text-2xl font-light tracking-[-0.035em] sm:text-3xl">
            {title}
          </h4>

          <p className="mt-2 max-w-lg text-xs leading-5 text-black/45">
            {copy}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function PremiumField({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-3 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/45"
      >
        {label}
      </label>

      <div className="group relative border-b border-black/20 transition duration-300 focus-within:border-black">
        <Icon
          size={16}
          strokeWidth={1.4}
          className="absolute left-0 top-1/2 -translate-y-1/2 text-black/35 transition group-focus-within:text-black"
        />

        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className="h-14 w-full bg-transparent pl-7 pr-3 text-sm outline-none placeholder:text-black/25"
        />
      </div>
    </div>
  );
}

function ContactForm({
  onSubmit,
  submitLabel,
}: {
  onSubmit: (
    event: FormEvent<HTMLFormElement>
  ) => void;
  submitLabel: string;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 sm:grid-cols-2"
    >
      <BasicField
        label="First name"
        name="firstName"
        required
      />

      <BasicField
        label="Last name"
        name="lastName"
        required
      />

      <BasicField
        label="Email"
        name="email"
        type="email"
        required
      />

      <BasicField
        label="Phone"
        name="phone"
        type="tel"
        required
      />

      <div className="sm:col-span-2">
        <label
          className="form-label"
          htmlFor="message"
        >
          How can we help?
        </label>

        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="form-control resize-none"
          placeholder="Write your message..."
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-5 text-black/55 sm:col-span-2">
        <input
          required
          type="checkbox"
          className="mt-1 accent-black"
        />

        <span>
          I agree that Atelier Nord may use these details to
          respond to this request.
        </span>
      </label>

      <div className="sm:col-span-2">
        <button
          className="button-dark"
          type="submit"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

function BasicField({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        className="form-label"
        htmlFor={name}
      >
        {label}
      </label>

      <input
        className="form-control"
        id={name}
        name={name}
        type={type}
        required={required}
      />
    </div>
  );
}

function SuccessState({
  kind,
  onReset,
}: {
  kind: "contact" | "design";
  onReset: () => void;
}) {
  return (
    <div className="relative overflow-hidden border border-black/10 bg-white/55 px-6 py-14 text-center sm:px-10 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-[#c9b89f]/25 blur-[80px]" />

      <div className="relative">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-black text-white">
          <CheckCircle2
            size={26}
            strokeWidth={1.4}
          />
        </span>

        <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.24em] text-black/40">
          Request received
        </p>

        <h3 className="mx-auto mt-5 max-w-xl text-4xl font-light leading-[1] tracking-[-0.045em] sm:text-5xl">
          {kind === "design"
            ? "Your design conversation has started."
            : "Thank you. Your request is noted."}
        </h3>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-black/55">
          This frontend demonstration does not send data to a
          server yet. The form is prepared to connect with the
          separate Node.js, Express and PostgreSQL backend.
        </p>

        <button
          type="button"
          onClick={onReset}
          className="group mt-8 inline-flex items-center gap-3 text-sm font-medium"
        >
          Send another request

          <ArrowRight
            size={15}
            className="transition group-hover:translate-x-1"
          />
        </button>
      </div>
    </div>
  );
}