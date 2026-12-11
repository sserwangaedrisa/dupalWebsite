import { useEffect } from "react";
import { ExternalLink, Settings } from "lucide-react";

/**
 * /admin hands off to the Decap CMS app served from /admin/index.html.
 * The CMS commits content changes to the connected Git repository — see
 * docs/CMS_SETUP.md for the one-time configuration.
 */
export default function AdminEntry() {
  useEffect(() => {
    window.location.replace("/admin/index.html");
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-forest px-6 text-center text-white">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-gold text-forest">
        <Settings className="size-7" />
      </span>
      <h1 className="mt-6 font-heading text-2xl font-semibold">
        Opening the content manager…
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#dce8e1]">
        The Decap CMS admin loads from{" "}
        <code className="font-mono">/admin/index.html</code>. If nothing
        happens, the Git backend has not been configured yet — see
        <code className="ml-1 font-mono">docs/CMS_SETUP.md</code> in the project
        repository.
      </p>
      <a
        href="/admin/index.html"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-forest transition-colors hover:bg-gold-soft"
        data-testid="admin-open-cms-link"
      >
        Open the CMS <ExternalLink className="size-4" />
      </a>
    </div>
  );
}
