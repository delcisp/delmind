import { describe, expect, it } from "vitest";
import { MAX_DOCUMENT_BYTES, validateDocumentFile } from "@/lib/document-rules";

describe("document upload rules", () => {
  it.each(["plan.pdf", "notes.docx", "interview.txt"])("accepts %s", (name) => {
    expect(validateDocumentFile({ name, size: 1024 })).toBeNull();
  });

  it("rejects unsupported file formats", () => {
    expect(validateDocumentFile({ name: "spreadsheet.xlsx", size: 1024 })).toBe(
      "Escolha um arquivo PDF, DOCX ou TXT.",
    );
  });

  it("rejects files over the 25 MB limit", () => {
    expect(validateDocumentFile({ name: "large.pdf", size: MAX_DOCUMENT_BYTES + 1 })).toBe(
      "Os arquivos devem ter no máximo 25 MB nesta demonstração.",
    );
  });
});
