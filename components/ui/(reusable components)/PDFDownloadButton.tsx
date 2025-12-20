"use client";

import { useState } from "react";
import { generatePDFFromHTML, printResume } from "@/lib/utils/pdfGenerator";
import { generateDocxFromResumeData } from "@/lib/utils/docxGenerator";
import { generateExcelFromResumeData } from "@/lib/utils/excelGenerator";
import { FiDownload, FiPrinter, FiLoader, FiFileText } from "react-icons/fi";
import { useResumeStore } from "@/lib/store/resumeStore";

interface Props {
  elementId: string;
  filename?: string;
  className?: string;
}

export default function PDFDownloadButton({
  elementId,
  filename = "resume.pdf",
  className = "",
}: Props) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isDocxLoading, setIsDocxLoading] = useState(false);
  const [isExcelLoading, setIsExcelLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resumeData = useResumeStore((state) => state.resumeData);

  const handleDownload = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      await generatePDFFromHTML(elementId, { filename });
    } catch (err) {
      console.error("Download error:", err);
      setError("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDocxDownload = async () => {
    setIsDocxLoading(true);
    setError(null);

    try {
      const docxFilename = filename.replace(".pdf", "") || "resume";
      await generateDocxFromResumeData(resumeData, {
        filename: `${docxFilename}.docx`,
      });
    } catch (err) {
      console.error("DOCX download error:", err);
      setError("Failed to generate DOCX file. Please try again.");
    } finally {
      setIsDocxLoading(false);
    }
  };

  const handleExcelDownload = async () => {
    setIsExcelLoading(true);
    setError(null);

    try {
      const excelFilename = filename.replace(".pdf", "") || "resume";
      await generateExcelFromResumeData(resumeData, {
        filename: `${excelFilename}.xlsx`,
      });
    } catch (err) {
      console.error("Excel download error:", err);
      setError("Failed to generate Excel file. Please try again.");
    } finally {
      setIsExcelLoading(false);
    }
  };

  const handlePrint = async () => {
    setIsPrinting(true);
    setError(null);

    try {
      await printResume(elementId);
    } catch (err) {
      console.error("Print error:", err);
      setError("Failed to print. Please try again.");
    } finally {
      setIsPrinting(false);
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={handleDownload}
          disabled={
            isGenerating || isPrinting || isDocxLoading || isExcelLoading
          }
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
        >
          {isGenerating ? (
            <>
              <FiLoader className="animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <FiDownload />
              Download PDF
            </>
          )}
        </button>

        <button
          onClick={handleDocxDownload}
          disabled={
            isGenerating || isPrinting || isDocxLoading || isExcelLoading
          }
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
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

        <button
          onClick={handleExcelDownload}
          disabled={
            isGenerating || isPrinting || isDocxLoading || isExcelLoading
          }
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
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

        <button
          onClick={handlePrint}
          disabled={
            isGenerating || isPrinting || isDocxLoading || isExcelLoading
          }
          className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
        >
          {isPrinting ? (
            <>
              <FiLoader className="animate-spin" />
              Preparing...
            </>
          ) : (
            <>
              <FiPrinter />
              Print
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="text-red-600 text-sm p-2 bg-red-50 rounded border border-red-200">
          {error}
        </div>
      )}
    </div>
  );
}
