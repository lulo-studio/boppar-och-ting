import type { Metadata } from "next";
import TackContent from "@/components/site/TackContent";

export const metadata: Metadata = {
  title: "Tack",
  description: "Tack för din bokning hos Boppar & ting.",
};

export default function TackPage() {
  return (
    <main>
      <TackContent />
    </main>
  );
}
