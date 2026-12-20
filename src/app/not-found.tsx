import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";
import { T } from "@/components/ui/T";

export default function NotFound() {
  return (
    <>
      <PageHead eyebrow="404" title={{ pt: "Página não encontrada.", en: "Page not found." }} />
      <div className="container page-body">
        <Link className="bc-btn bc-btn--primary" href="/">
          <T v={{ pt: "Voltar ao início", en: "Back home" }} />
        </Link>
      </div>
    </>
  );
}
