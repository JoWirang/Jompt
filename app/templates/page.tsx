import TemplatesCatalog from "@/components/TemplatesCatalog";
import BrowseByType from "@/components/BrowseByType";

// The catalog itself is drawn in the browser (shuffle, filters, the saved view), so a crawler gets
// no templates from it. The links under it are in the page as sent: the newest templates and one
// list page per site type, which together lead to every template.
export default function TemplatesPage() {
  return (
    <>
      <TemplatesCatalog />
      <BrowseByType newest={24} />
    </>
  );
}
