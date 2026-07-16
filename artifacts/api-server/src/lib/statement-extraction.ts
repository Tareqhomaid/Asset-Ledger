import * as XLSX from "xlsx";

/**
 * Extracts raw text content from an uploaded financial statement file
 * (PDF or Excel), so it can be handed to the AI model for analysis.
 */
export async function extractStatementText(
  buffer: Buffer,
  mimeType: string,
  fileName: string,
): Promise<string> {
  const lower = fileName.toLowerCase();

  if (mimeType === "application/pdf" || lower.endsWith(".pdf")) {
    // Lazy import: pdf-parse runs a debug code path when required at module
    // load time if it detects it's the "main" module, so import lazily.
    const pdfParse = (await import("pdf-parse")).default;
    const result = await pdfParse(buffer);
    return result.text;
  }

  if (
    lower.endsWith(".xlsx") ||
    lower.endsWith(".xls") ||
    mimeType.includes("spreadsheet") ||
    mimeType.includes("excel")
  ) {
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const sheetTexts = workbook.SheetNames.map((sheetName) => {
      const sheet = workbook.Sheets[sheetName];
      const csv = XLSX.utils.sheet_to_csv(sheet);
      return `# Sheet: ${sheetName}\n${csv}`;
    });
    return sheetTexts.join("\n\n");
  }

  if (mimeType.startsWith("text/") || lower.endsWith(".csv")) {
    return buffer.toString("utf-8");
  }

  throw new Error(
    `Unsupported file type "${mimeType}" for "${fileName}". Upload a PDF, Excel (.xlsx/.xls), or CSV file.`,
  );
}
