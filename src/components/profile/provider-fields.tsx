import { CATEGORIES } from "@/lib/categories";
import type { ProviderProfileRow } from "@/lib/supabase/types";

const inputClass =
  "rounded-lg border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export function ProviderFields({ defaults }: { defaults?: ProviderProfileRow | null }) {
  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">What kind of work do you do?</span>
        <select
          name="category"
          required
          defaultValue={defaults?.category ?? ""}
          className={inputClass}
        >
          <option value="" disabled>
            Choose a category
          </option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">
          Specific skills <span className="font-normal text-neutral-400">(optional)</span>
        </span>
        <input
          type="text"
          name="skills"
          placeholder="e.g. tiling, pool cleaning, braiding"
          defaultValue={defaults?.skills ?? ""}
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-700">City / town</span>
          <input
            type="text"
            name="city"
            required
            placeholder="e.g. Johannesburg"
            defaultValue={defaults?.city ?? ""}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-700">
            Suburb / area <span className="font-normal text-neutral-400">(optional)</span>
          </span>
          <input
            type="text"
            name="area"
            placeholder="e.g. Sandton"
            defaultValue={defaults?.area ?? ""}
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">
          Tell clients about yourself <span className="font-normal text-neutral-400">(optional)</span>
        </span>
        <textarea
          name="bio"
          rows={3}
          placeholder="What you do, how long you've been doing it, anything clients should know."
          defaultValue={defaults?.bio ?? ""}
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-700">
            WhatsApp number <span className="font-normal text-neutral-400">(optional, if different)</span>
          </span>
          <input
            type="tel"
            name="whatsapp"
            placeholder="+27 71 234 5678"
            defaultValue={defaults?.whatsapp ?? ""}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-700">
            Years of experience <span className="font-normal text-neutral-400">(optional)</span>
          </span>
          <input
            type="number"
            name="years_experience"
            min={0}
            max={80}
            defaultValue={defaults?.years_experience ?? ""}
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">
          Rate <span className="font-normal text-neutral-400">(optional)</span>
        </span>
        <input
          type="text"
          name="rate_info"
          placeholder="e.g. R150/hour, or R500 per job"
          defaultValue={defaults?.rate_info ?? ""}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-neutral-700">
          Photo <span className="font-normal text-neutral-400">(optional)</span>
        </span>
        <input
          type="file"
          name="photo"
          accept="image/*"
          className="rounded-lg border border-dashed border-neutral-300 px-4 py-3 text-sm text-neutral-600 file:mr-4 file:rounded-md file:border-0 file:bg-neutral-100 file:px-3 file:py-1.5 file:text-sm file:font-medium"
        />
      </label>
    </div>
  );
}
