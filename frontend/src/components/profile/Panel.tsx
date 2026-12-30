import { FormFooter } from "@/components/form/FormFooter";
import type { useApiForm } from "@/lib/use-api-form";

/** Khung trắng bên phải trang Hồ sơ: tiêu đề, các ô nhập, nút lưu ở cuối */
export function Panel({
  title,
  note,
  button,
  form,
  children,
}: {
  title: string;
  note: string;
  button: string;
  form: ReturnType<typeof useApiForm>;
  children: React.ReactNode;
}) {
  return (
    <form
      onSubmit={form.onSubmit}
      onChange={form.onChange}
      method="post"
      noValidate
      className="rounded-2xl border border-line bg-white"
    >
      <div className="border-b border-line px-8 py-6">
        <h1 className="text-2xl">{title}</h1>
        <p className="mt-1">{note}</p>
      </div>
      <div className="space-y-6 px-8 py-7">{children}</div>
      <FormFooter
        form={form}
        button={button}
        className="rounded-b-2xl border-t bg-field px-8 py-4.5"
      />
    </form>
  );
}
