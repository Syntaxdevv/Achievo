import { useRef, useState } from "react";
import { UserRound, ImagePlus, Upload, X } from "lucide-react";

import type { ChangeEvent } from "react";
import type { ResumeData } from "../../../types/resume";

import Section from "../shared/EditorSection";
import Field from "../shared/Field";

type PersonalInformationProps = {
  personal: ResumeData["personal"];
  updatePersonal: (field: keyof ResumeData["personal"], value: string) => void;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function PersonalInformation({
  personal,
  updatePersonal,
}: PersonalInformationProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState("");

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setPhotoError("Image must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        updatePersonal("photo", reader.result);
      }
    };

    reader.onerror = () => {
      setPhotoError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleRemovePhoto = () => {
    updatePersonal("photo", "");
    setPhotoError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Section
      title="Personal Information"
      description="Your identity and professional contact details."
      icon={<UserRound size={17} />}
    >
      <div className="space-y-5">
        <div>
          <p className="mb-3 text-xs font-bold text-[#263B55]">
            Profile Picture
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border border-[#E9E4D9] bg-[#F7F4EF]">
              {personal.photo ? (
                <img
                  src={personal.photo}
                  alt="Resume profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImagePlus size={30} className="text-[#A58A65]" />
              )}
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-[#17243A]">
                Add a professional photo
              </p>

              <p className="mt-1 text-xs leading-relaxed text-[#737B85]">
                Upload a JPG, PNG, or WEBP image. Maximum file size is 5MB.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-[#A92338] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#941C2C]"
                >
                  <Upload size={14} />
                  {personal.photo ? "Change Photo" : "Upload Photo"}
                </button>

                {personal.photo && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-2 border border-[#E9E4D9] px-4 py-2.5 text-xs font-semibold text-[#737B85] transition-colors hover:border-[#A92338] hover:text-[#A92338]"
                  >
                    <X size={14} />
                    Remove
                  </button>
                )}
              </div>

              {photoError && (
                <p className="mt-2 text-xs text-[#A92338]">{photoError}</p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[#EEEAE3] pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Full Name"
              value={personal.name}
              onChange={(v) => updatePersonal("name", v)}
              placeholder="e.g. Alex Morgan"
            />

            <Field
              label="Professional Title"
              value={personal.title}
              onChange={(v) => updatePersonal("title", v)}
              placeholder="e.g. Frontend Developer"
            />

            <Field
              label="Email Address"
              type="email"
              value={personal.email}
              onChange={(v) => updatePersonal("email", v)}
            />

            <Field
              label="Phone Number"
              value={personal.phone}
              onChange={(v) => updatePersonal("phone", v)}
            />

            <Field
              label="City / Country"
              value={personal.location}
              onChange={(v) => updatePersonal("location", v)}
              placeholder="e.g. Angeles City, Philippines"
            />
          </div>
        </div>

        <div className="border-t border-[#EEEAE3] pt-4">
          <p className="mb-3 text-xs font-bold text-[#263B55]">
            Professional Links
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="LinkedIn URL"
              value={personal.linkedin}
              onChange={(v) => updatePersonal("linkedin", v)}
              placeholder="https://linkedin.com/in/..."
            />

            <Field
              label="GitHub URL"
              value={personal.github}
              onChange={(v) => updatePersonal("github", v)}
              placeholder="https://github.com/..."
            />

            <Field
              label="Portfolio URL"
              value={personal.portfolio}
              onChange={(v) => updatePersonal("portfolio", v)}
              placeholder="https://..."
            />

            <Field
              label="Personal Website"
              value={personal.website ?? ""}
              onChange={(v) => updatePersonal("website", v)}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
