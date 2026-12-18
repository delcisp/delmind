export const MAX_DOCUMENT_BYTES = 25 * 1024 * 1024;
const mimeByExtension: Record<string, string[]> = {
  pdf: ["application/pdf"],
  docx: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  txt: ["text/plain"],
};
export function validateDocumentFile(
  file: Pick<File, "name" | "size"> & { type?: string },
): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const accepted = mimeByExtension[extension];
  if (!accepted) return "Escolha um arquivo PDF, DOCX ou TXT.";
  if (file.size === 0) return "O arquivo está vazio.";
  if (file.size > MAX_DOCUMENT_BYTES) return "Os arquivos devem ter no máximo 25 MB.";
  // An empty MIME is common in OS file pickers. The backend must inspect the bytes.
  if (file.type && !accepted.includes(file.type))
    return "O tipo MIME não corresponde à extensão do arquivo.";
  return null;
}
export function documentFileKey(file: Pick<File, "name" | "size" | "lastModified">) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}
