"use client";

import { useState } from "react";
import { PDFDownloadLink, pdf } from "@react-pdf/renderer";
import { useResumeStore } from "@/lib/store/resumeStore";
import { generateDocxFromResumeData } from "@/lib/utils/docxGenerator";
import { generateExcelFromResumeData } from "@/lib/utils/excelGenerator";
import PDFResume from "./PDFResume";
import { FiDownload, FiLoader, FiFileText } from "react-icons/fi";

export default function PDFDownloader() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const styleConfig = useResumeStore((state) => state.styleConfig);
  const [isReady, setIsReady] = useState(false);
  const [isDocxLoading, setIsDocxLoading] = useState(false);
  const [isExcelLoading, setIsExcelLoading] = useState(false);

  const filename = `${resumeData.personalInfo.name.replace(
    /\s+/g,
    "_"
  )}_Resume.pdf`;
  const docxFilename = `${resumeData.personalInfo.name.replace(
    /\s+/g,
    "_"
  )}_Resume`;
  const excelFilename = `${resumeData.personalInfo.name.replace(
    /\s+/g,
    "_"
  )}_Resume`;

  // Alternative: Generate blob and handle manually
  const handleDownload = async () => {
    const blob = await pdf(
      <PDFResume
        data={resumeData}
        style={styleConfig}
        templateId={styleConfig.templateId}
      />
    ).toBlob();

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDocxDownload = async () => {
    setIsDocxLoading(true);
    try {
      await generateDocxFromResumeData(resumeData, {
        filename: `${docxFilename}.docx`,
      });
    } catch (error) {
      console.error("DOCX download error:", error);
    } finally {
      setIsDocxLoading(false);
    }
  };

  const handleExcelDownload = async () => {
    setIsExcelLoading(true);
    try {
      await generateExcelFromResumeData(resumeData, {
        filename: `${excelFilename}.xlsx`,
      });
    } catch (error) {
      console.error("Excel download error:", error);
    } finally {
      setIsExcelLoading(false);
    }
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {/* Option 1: Built-in PDFDownloadLink */}
      <PDFDownloadLink
        document={
          <PDFResume
            data={resumeData}
            style={styleConfig}
            templateId={styleConfig.templateId}
          />
        }
        fileName={filename}
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
      >
        {({ loading }) =>
          loading ? (
            <>
              <FiLoader className="animate-spin" />
              Preparing PDF...
            </>
          ) : (
            <>
              <FiDownload />
              Download PDF
            </>
          )
        }
      </PDFDownloadLink>

      {/* DOCX Download Button */}
      <button
        onClick={handleDocxDownload}
        disabled={isDocxLoading}
        className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
      >
        {isDocxLoading ? (
          <>
            <FiLoader className="animate-spin" />
            Generating DOCX...
          </>
        ) : (
          <>
            <FiFileText />
            Download DOCX
          </>
        )}
      </button>

      {/* Excel Download Button */}
      <button
        onClick={handleExcelDownload}
        disabled={isExcelLoading}
        className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
      >
        {isExcelLoading ? (
          <>
            <FiLoader className="animate-spin" />
            Generating Excel...
          </>
        ) : (
          <>
            <FiFileText />
            Download Excel
          </>
        )}
      </button>

      {/* Option 2: Manual PDF download button */}
      {/* <button
        onClick={handleDownload}
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        <FiDownload />
        Download PDF
      </button> */}
    </div>
  );
}
