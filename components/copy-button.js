import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export function CopyButton({ text, label, accessibleLabel, className }) {
  const [status, setStatus] = useState("idle");
  const copied = status === "copied";

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setStatus("idle"), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={copy} aria-label={accessibleLabel}>
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        <span role="status">{copied ? "Copied" : label}</span>
      </button>
      {status === "manual" && (
        <label className="manual-copy">
          Select the text below to copy it manually
          <textarea
            readOnly
            rows={text.length > 80 ? 5 : 2}
            value={text}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
}
