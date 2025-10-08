import { BrowseContent } from "@/components/browse-content";
import { contentData } from "@/lib/data";

export default function BrowsePage() {
  // In a real app, this data would likely be fetched from an API
  const allContent = contentData;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold font-headline">Browse Content</h1>
      <BrowseContent allContent={allContent} />
    </div>
  );
}
