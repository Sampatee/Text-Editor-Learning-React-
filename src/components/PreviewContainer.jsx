export default function PreviewContainer({ containerClass, previewText }) {
  return (
    <div className={containerClass}>
      <h2>Preview</h2>
      <div className="preview">{previewText}</div>
    </div>
  );
}
