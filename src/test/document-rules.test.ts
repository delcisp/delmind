import { describe, expect, it } from "vitest";
import { MAX_DOCUMENT_BYTES, validateDocumentFile } from "@/lib/document-rules";

describe("document upload rules", () => {
  it.each(["plan.pdf", "notes.docx", "interview.txt"])("accepts %s", (name) => {
    expect(validateDocumentFile({ name, size: 1024 })).toBeNull();
  });

  it("rejects unsupported file formats", () => {
    expect(validateDocumentFile({ name: "spreadsheet.xlsx", size: 1024 })).toBe(
      "Choose a PDF, DOCX, or TXT file.",
    );
  });

  it("rejects files over the 25 MB limit", () => {
    expect(validateDocumentFile({ name: "large.pdf", size: MAX_DOCUMENT_BYTES + 1 })).toBe(
      "Files must be smaller than 25 MB in this demo.",
    );
  });
});
