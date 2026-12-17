export const MAX_DOCUMENT_BYTES = 25 * 1024 * 1024;
const acceptedExtensions = ["pdf", "docx", "txt"];

export function validateDocumentFile(file: Pick<File, "name" | "size">): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!acceptedExtensions.includes(extension)) return "Escolha um arquivo PDF, DOCX ou TXT.";
  if (file.size > MAX_DOCUMENT_BYTES)
    return "Os arquivos devem ter no máximo 25 MB nesta demonstração.";
  return null;
}
