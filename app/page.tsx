"use client";

import React, { useState, useRef } from "react";

/**
 * Drag-and-Drop Canvas for PDF Uploads
 *
 * This component presents a central drop area ("canvas") where users can drag PDF files.
 * After dropping, it lists the file names and (optionally) renders simple previews using <embed>.
 * This example is basic for demonstration. For production, consider validating file types,
 * size, and persistent storage (not shown here).
 */
export default function PDFDropCanvas() {
  // State to store uploaded PDFs (as File objects)
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);

  // State to control drag-over highlighting
  const [isDragActive, setIsDragActive] = useState(false);

  // Reference to the drop area
  const dropRef = useRef<HTMLDivElement>(null);

  /**
   * Handle drag events to highlight the canvas when files are dragged over it.
   */
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  /**
   * Reset drag highlight when drag leaves the canvas.
   */
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  /**
   * Handle dropping files onto the canvas.
   * Accepts only PDF files.
   */
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    // Filter only PDFs
    const pdfOnly = files.filter(
      (file) => file.type === "application/pdf" || file.name.endsWith(".pdf")
    );
    if (pdfOnly.length > 0) {
      setPdfFiles((prev) => [...prev, ...pdfOnly]);
    }
  };

  /**
   * Optional: Handle selecting files via file picker instead of drag-and-drop
   */
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    const pdfOnly = files.filter(
      (file) => file.type === "application/pdf" || file.name.endsWith(".pdf")
    );
    if (pdfOnly.length > 0) {
      setPdfFiles((prev) => [...prev, ...pdfOnly]);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-16 p-8 bg-white rounded-lg shadow-md flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-6 text-center">
        📄 PDF Drag & Drop ( by Sharif Ssebayigga)
      </h2>
      <div
        ref={dropRef}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`w-full h-48 border-4 border-dashed flex flex-col items-center justify-center cursor-pointer transition rounded-lg
          ${
            isDragActive
              ? "border-blue-400 bg-blue-50"
              : "border-gray-300 bg-gray-50"
          }
        `}
        tabIndex={0}
        aria-label="Drop PDFs here"
        onClick={() => {
          // Open file picker on canvas click
          dropRef.current?.querySelector<HTMLInputElement>("input")?.click();
        }}
      >
        <p className="text-lg text-gray-600">
          Drag and drop PDF files here
          <br />
          <span className="text-sm text-gray-400">or click to select</span>
        </p>
        <input
          type="file"
          accept="application/pdf"
          multiple
          className="hidden"
          onChange={handleFileInputChange}
          tabIndex={-1}
        />
      </div>

      {/* Display uploaded PDFs */}
      {pdfFiles.length > 0 && (
        <div className="w-full mt-8">
          <h3 className="text-lg font-semibold mb-3">Uploaded PDFs</h3>
          <ul className="space-y-4">
            {pdfFiles.map((file, idx) => (
              <li
                key={idx}
                className="flex flex-col gap-2 border rounded p-3 bg-gray-50 shadow-sm"
              >
                <span className="font-medium text-gray-700">{file.name}</span>
                {/* Simple PDF preview using <embed>; for more control use PDF.js */}
                <embed
                  src={URL.createObjectURL(file)}
                  type="application/pdf"
                  width="100%"
                  height="120px"
                  className="rounded border"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * ---------------------------------------
 * EXPLANATION:
 * ---------------------------------------
 * 1. State Tracks:
 *    - pdfFiles: All the PDF files dropped/uploaded on this canvas.
 *    - isDragActive: For UI highlighting during drag-over.
 *
 * 2. Drag-and-Drop:
 *    - `onDragOver`: Prevents browser default and enables highlighting.
 *    - `onDragLeave`: Removes highlighting when drag leaves.
 *    - `onDrop`: Gets transferred files, filters PDFs, and appends them to state.
 *    - Only PDFs (by MIME type or extension) are accepted.
 *
 * 3. File Picker:
 *    - Clicking the drop area triggers a file picker for accessibility.
 *    - Also filters and adds PDFs.
 *
 * 4. Display:
 *    - Lists PDF file names below the canvas after upload.
 *    - Uses `<embed>` to render simple PDF previews (most browsers support this).
 *    - For full-featured rendering (zoom, pages), consider PDF.js.
 *
 * 5. General:
 *    - Uses Tailwind CSS for styling (ensure it's set up in your app).
 *    - No persistence: refresh clears uploaded files (keep in state only).
 *
 * 6. Usage:
 *    - Place this code in your `app/page.tsx` file.
 *    - This code is for use with the Next.js App Router and expects client-side rendering.
 */
