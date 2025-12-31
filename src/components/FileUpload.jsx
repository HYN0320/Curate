function FileUpload({ onSelect }) {
  return (
    <div>
      <label>PDF 업로드:</label>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => onSelect(e.target.files[0])}
      />
    </div>
  );
}

export default FileUpload;
