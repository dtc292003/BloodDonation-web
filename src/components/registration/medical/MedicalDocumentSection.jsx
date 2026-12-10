export default function MedicalDocumentSection({ files, errors, onFileChange }) {
  return (
    <section className="space-y-4 border-t border-[#E2E6EB] pt-7" aria-labelledby="medical-doc-heading">
      <h2 id="medical-doc-heading" className="text-base font-semibold text-[#263445]">Giấy tờ xác minh</h2>
      <div className="space-y-3 rounded-lg border border-dashed border-[#AAB6C4] bg-[#F7F8FA] p-4 sm:p-5">
        <div className="min-w-0"><label htmlFor="medical-documents" className="block text-sm font-semibold text-[#263445]">Giấy phép và tài liệu chứng minh <span className="text-[#B4232D]">*</span></label><p id="medical-doc-hint" className="mt-1 text-xs leading-5 text-[#475569]">PDF, JPG, PNG · Tối đa 5 MB mỗi tệp. Chọn lại để thay toàn bộ danh sách.</p></div>
        <input id="medical-documents" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={onFileChange} aria-invalid={Boolean(errors.document)} aria-describedby={errors.document ? "medical-doc-hint medical-doc-error" : "medical-doc-hint"} className="block w-full min-w-0 rounded-md border border-[#CED5DE] bg-white p-2 text-sm file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#FDF2F2] file:px-3 file:font-medium file:text-[#B4232D] focus-visible:outline-2 focus-visible:outline-[#B4232D]" />
        {files.length > 0 && <ul aria-label="Tệp đã chọn" className="divide-y divide-[#E2E6EB] rounded-md border border-[#E2E6EB] bg-white">{files.map((file, i) => <li className="flex min-w-0 items-start gap-2 px-3 py-3 text-sm text-[#475569]" key={`${file.name}-${i}`}><span className="min-w-0 flex-1 break-all">{file.name}<span className="mt-1 block text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</span></span></li>)}</ul>}
        {errors.document && <p id="medical-doc-error" role="alert" className="text-sm text-[#B4232D]">{errors.document}</p>}
      </div>
    </section>
  );
}
