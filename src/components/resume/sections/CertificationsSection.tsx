import type { ResumeCertification } from "../../../types/resume";

type CertificationsSectionProps = {
  certifications: ResumeCertification[];
  fontScale?: number;
};

export default function CertificationsSection({
  certifications,
  fontScale = 1,
}: CertificationsSectionProps) {
  return (
    <div className="space-y-3 text-left">
      {certifications.map((item, index) => (
        <div key={index}>
          <h4
            className="text-left font-bold leading-snug text-gray-900"
            style={{ fontSize: `${10 * fontScale}px` }} >
            {item.name || "Certification"}
          </h4>

          {item.issuer && (
            <p
              className="mt-0.5 text-left text-gray-700"
              style={{ fontSize: `${9 * fontScale}px` }} >
              {item.issuer}
            </p>
          )}

          {(item.issueDate || item.expiryDate) && (
            <p
              className="mt-0.5 text-left text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }} >
              {[item.issueDate, item.expiryDate].filter(Boolean).join(" – ")}
            </p>
          )}

          {item.credentialUrl && (
            <p
              className="mt-1 break-all text-left text-gray-500"
              style={{ fontSize: `${8.5 * fontScale}px` }}>
              {item.credentialUrl}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
