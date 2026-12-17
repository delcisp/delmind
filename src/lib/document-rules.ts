export const MAX_DOCUMENT_BYTES = 25 * 1024 * 1024;
const acceptedExtensions = ["pdf", "docx", "txt"];

export function validateDocumentFile(file: Pick<File, "name" | "size">): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!acceptedExtensions.includes(extension)) return "Choose a PDF, DOCX, or TXT file.";
  if (file.size > MAX_DOCUMENT_BYTES) return "Files must be smaller than 25 MB in this demo.";
  return null;
}
