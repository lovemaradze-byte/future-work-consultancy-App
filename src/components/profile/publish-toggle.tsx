import { setListingPublished } from "@/lib/actions/profile";

export function PublishToggle({ isPublished }: { isPublished: boolean }) {
  return (
    <form
      action={async () => {
        "use server";
        await setListingPublished(!isPublished);
      }}
    >
      <button
        type="submit"
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
          isPublished
            ? "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            : "bg-green-600 text-white hover:bg-green-700"
        }`}
      >
        {isPublished ? "Unpublish (hide from clients)" : "Publish (make visible to clients)"}
      </button>
    </form>
  );
}
