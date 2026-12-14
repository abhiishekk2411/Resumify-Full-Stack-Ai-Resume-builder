import { useEffect, useRef } from "react";
import ClassicTemplate from "./templates/ClassicTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import MinimalImageTemplate from "./templates/MinimalImageTemplate";

const A4_HEIGHT_PX = 1122;

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {
  const previewRef = useRef(null);

  useEffect(() => {
    const applyPrintScale = () => {
      const el = previewRef.current;
      if (!el) return;
      el.style.setProperty("--print-scale", "1");
      const contentHeight = el.scrollHeight;
      const scale =
        contentHeight > A4_HEIGHT_PX ? A4_HEIGHT_PX / contentHeight : 1;
      el.style.setProperty("--print-scale", scale.toFixed(4));
    };

    const resetPrintScale = () => {
      const el = previewRef.current;
      if (!el) return;
      el.style.setProperty("--print-scale", "1");
    };

    window.addEventListener("beforeprint", applyPrintScale);
    window.addEventListener("afterprint", resetPrintScale);
    return () => {
      window.removeEventListener("beforeprint", applyPrintScale);
      window.removeEventListener("afterprint", resetPrintScale);
    };
  }, []);

  const rawColor = accentColor || data?.accent_color || "#3B82F6";
  const resolvedAccentColor =
    rawColor.startsWith("#") || rawColor.startsWith("rgb")
      ? rawColor
      : `#${rawColor}`;

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={resolvedAccentColor} />;
      case "minimal":
        return <MinimalTemplate data={data} accentColor={resolvedAccentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={resolvedAccentColor} />;
      default:
        return <ClassicTemplate data={data} accentColor={resolvedAccentColor} />;
    }
  };
  return (
    <div className="w-full bg-gray-100">
      <div
        ref={previewRef}
        id="resume-preview"
        className={
          "border border-gray-200 print:shadow-none print:border-none " +
          classes
        }
      >
        {renderTemplate()}
      </div>
    </div>
  );
};

export default ResumePreview;
