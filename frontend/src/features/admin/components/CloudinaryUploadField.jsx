import React, { useState } from "react";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { FormField } from "../../../design-system/molecules/FormField.jsx";
import { adminApi } from "../../../services/api/admin.api.js";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_PDF_BYTES = 20 * 1024 * 1024;

export function CloudinaryUploadField({ id, label, value, onChange, resourceType = "image" }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const url = typeof value === "string" ? value : value?.url || "";

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const isPdf = resourceType === "raw";
    if (isPdf && file.type !== "application/pdf") return setError("Choose a PDF file.");
    if (!isPdf && !file.type.startsWith("image/")) return setError("Choose an image file.");
    if (file.size > (isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES)) return setError(`File exceeds the ${isPdf ? "20 MB" : "10 MB"} limit.`);

    setError("");
    setUploading(true);
    try {
      const signature = await adminApi.mediaUploadSignature(resourceType);
      const body = new FormData();
      body.append("file", file);
      body.append("api_key", signature.apiKey);
      body.append("timestamp", String(signature.timestamp));
      body.append("folder", signature.folder);
      body.append("signature", signature.signature);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${signature.cloudName}/${resourceType}/upload`, { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message || "Cloudinary upload failed.");
      const asset = { url: result.secure_url, publicId: result.public_id, alt: file.name, bytes: result.bytes };
      onChange(isPdf ? asset.url : asset);
    } catch (uploadError) {
      setError(uploadError?.message || "Unable to upload this file.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-space-2">
      <FormField id={id} label={`${label} URL`} type="url" inputProps={{ value: url, onChange: (event) => onChange(resourceType === "raw" ? event.target.value : { ...(typeof value === "object" ? value : {}), url: event.target.value }) }} />
      <div className="flex flex-wrap items-center gap-space-2">
        <Button type="button" variant="outline" size="sm" disabled={uploading} onClick={() => document.getElementById(`${id}-file`)?.click()}>{uploading ? "Uploading…" : `Upload ${resourceType === "raw" ? "PDF" : "image"}`}</Button>
        <input id={`${id}-file`} className="sr-only" type="file" accept={resourceType === "raw" ? "application/pdf" : "image/*"} onChange={handleFileChange} />
        <span className="font-body-sm text-mono-grey-400 dark:text-mono-grey-300">Signed upload · {resourceType === "raw" ? "20 MB PDF max" : "10 MB image max"}</span>
      </div>
      {error ? <p role="alert" className="font-body-sm text-mono-grey-500 dark:text-mono-grey-300">{error}</p> : null}
    </div>
  );
}

export default CloudinaryUploadField;
