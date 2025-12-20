"use client";

import React from "react";
import { useResumeStore } from "@/lib/store/resumeStore";
import { TEMPLATES } from "./TemplateRegistry";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

const TemplateRenderer = React.memo(() => {
  const resumeData = useResumeStore((state) => state.resumeData);
  const styleConfig = useResumeStore((state) => state.styleConfig);

  // Memoize CSS variables to prevent unnecessary recalculations
  const cssVariables = React.useMemo(
    () => ({
      "--font-size-name": `${styleConfig.fontSize.name}px`,
      "--font-size-heading": `${styleConfig.fontSize.heading}px`,
      "--font-size-subheading": `${styleConfig.fontSize.subheading}px`,
      "--font-size-body": `${styleConfig.fontSize.body}px`,
    }),
    [styleConfig.fontSize]
  );

  const template = TEMPLATES.find((t) => t.id === styleConfig.templateId);

  if (!template) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">Template not found</p>
      </div>
    );
  }

  const TemplateComponent = template.component;

  return (
    <>
      <style jsx global>{`
        #resume-preview {
          print-color-adjust: exact;
          -webkit-print-color-adjust: exact;
          text-rendering: optimizeSpeed;
          font-display: swap;
        }

        #resume-preview h1 {
          font-size: var(--font-size-name) !important;
          line-height: 1.2 !important;
          font-weight: 700 !important;
        }

        #resume-preview h2 {
          font-size: var(--font-size-heading) !important;
          line-height: 1.3 !important;
          font-weight: 600 !important;
        }

        #resume-preview h3 {
          font-size: var(--font-size-subheading) !important;
          line-height: 1.3 !important;
          font-weight: 600 !important;
        }

        #resume-preview p,
        #resume-preview span,
        #resume-preview div {
          font-size: var(--font-size-body) !important;
        }

        @media print {
          .page-break {
            page-break-before: always;
          }
          .avoid-break {
            page-break-inside: avoid;
          }
        }
      `}</style>
      <div className="w-full h-full overflow-auto bg-gray-100 p-8">
        <div className="max-w-[210mm] mx-auto">
          <div
            id="resume-preview"
            className="print:shadow-none bg-white rounded-lg overflow-hidden"
            style={{
              minHeight: "297mm",
              ...cssVariables,
            }}
          >
            <TemplateComponent
              data={resumeData}
              style={{
                ...styleConfig,
                fontSize: {
                  ...styleConfig.fontSize,
                  body: Math.max(styleConfig.fontSize.body, 9),
                },
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
});

TemplateRenderer.displayName = "TemplateRenderer";

export default TemplateRenderer;
