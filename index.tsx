import { createFileRoute } from "@tanstack/react-router";
import { DataCleaner } from "@/components/DataCleaner";

const title = "Data Cleaner — remove duplicates and fix blanks";
const description =
  "Upload a spreadsheet, find duplicate rows, choose what to do with blanks and download a cleaned copy.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <DataCleaner />;
}
