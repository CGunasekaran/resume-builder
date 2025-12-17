#!/usr/bin/env node

/**
 * Script to automatically fix color contrast issues in resume templates
 * This script adds ContrastText imports and replaces hardcoded text-white classes
 */

const fs = require("fs");
const path = require("path");
const { glob } = require("glob");

const TEMPLATES_DIR = "components/templates";
const CONTRAST_IMPORT =
  "import { ContrastText, IconBadge } from '@/components/ui/ContrastText';";

// Common color mappings for backgrounds
const BACKGROUND_COLORS = {
  "bg-gray-900": "#111827",
  "bg-slate-900": "#0f172a",
  "bg-slate-800": "#1e293b",
  "bg-blue-600": "#2563eb",
  "bg-purple-600": "#9333ea",
  "bg-indigo-600": "#4f46e5",
  "bg-green-600": "#16a34a",
  "bg-red-600": "#dc2626",
};

function addContrastImport(content) {
  // Check if ContrastText is already imported
  if (content.includes("ContrastText")) {
    return content;
  }

  // Find the last import statement
  const importRegex = /^import.*from.*['"];$/gm;
  const imports = content.match(importRegex);

  if (imports && imports.length > 0) {
    const lastImport = imports[imports.length - 1];
    const lastImportIndex = content.indexOf(lastImport) + lastImport.length;

    return (
      content.slice(0, lastImportIndex) +
      "\n" +
      CONTRAST_IMPORT +
      content.slice(lastImportIndex)
    );
  }

  return content;
}

function fixHardcodedTextWhite(content) {
  // Fix simple text-white classes in div/span elements
  content = content.replace(
    /className="([^"]*)\btext-white\b([^"]*)"/g,
    (match, before, after) => {
      const cleanBefore = before.trim();
      const cleanAfter = after.trim();
      const allClasses = `${cleanBefore} ${cleanAfter}`.trim();

      // Remove text-white from classes
      const newClasses = allClasses
        .replace(/\btext-white\b/g, "")
        .replace(/\s+/g, " ")
        .trim();

      return `className="${newClasses}"`;
    }
  );

  // Fix headers with hardcoded bg-gray-900 text-white
  content = content.replace(
    /className="([^"]*)\bbg-gray-900\s+text-white\b([^"]*)"/g,
    'className="$1bg-gray-900$2"'
  );

  // Fix other common dark background + text-white combinations
  content = content.replace(
    /className="([^"]*)\bbg-slate-900\s+text-white\b([^"]*)"/g,
    'className="$1bg-slate-900$2"'
  );

  return content;
}

function wrapWithContrastText(content) {
  // Replace hardcoded text-white headers
  content = content.replace(
    /<header className="bg-gray-900 p-\d+">\s*<h1 className="([^"]*)">\s*{([^}]+)}\s*<\/h1>/g,
    `<header className="bg-gray-900 p-10">
        <ContrastText backgroundColor="#111827" as="h1" className="$1">
          {$2}
        </ContrastText>`
  );

  // Replace text-white badges with IconBadge components
  content = content.replace(
    /<(?:span|div)\s+className="([^"]*text-white[^"]*font-bold[^"]*)"\s+style={{[^}]*backgroundColor:\s*([^,}]+)[^}]*}}\s*>\s*{([^}]+)}\s*<\/(?:span|div)>/g,
    (match, className, bgColor, children) => {
      const cleanClassName = className
        .replace(/\btext-white\b/g, "")
        .replace(/\s+/g, " ")
        .trim();
      return `<IconBadge
                      backgroundColor={${bgColor}}
                      className="${cleanClassName}"
                    >
                      {${children}}
                    </IconBadge>`;
    }
  );

  return content;
}

function processTemplate(filePath) {
  console.log(`Processing: ${filePath}`);

  let content = fs.readFileSync(filePath, "utf8");
  const originalContent = content;

  // Add ContrastText import
  content = addContrastImport(content);

  // Fix hardcoded text-white classes
  content = fixHardcodedTextWhite(content);

  // Wrap with ContrastText components
  content = wrapWithContrastText(content);

  // Only write if there are changes
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log(`✓ Updated: ${filePath}`);
    return true;
  } else {
    console.log(`- No changes needed: ${filePath}`);
    return false;
  }
}

async function main() {
  console.log("🎨 Fixing template contrast issues...\n");

  try {
    // Find all template files
    const templateFiles = await glob(`${TEMPLATES_DIR}/**/*.tsx`, {
      cwd: process.cwd(),
      absolute: true,
    });

    let updatedCount = 0;

    for (const file of templateFiles) {
      if (processTemplate(file)) {
        updatedCount++;
      }
    }

    console.log(
      `\n✨ Complete! Updated ${updatedCount} out of ${templateFiles.length} template files.`
    );
    console.log("🔍 You may need to manually review some complex cases.");
  } catch (error) {
    console.error("❌ Error processing templates:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  processTemplate,
  addContrastImport,
  fixHardcodedTextWhite,
  wrapWithContrastText,
};
