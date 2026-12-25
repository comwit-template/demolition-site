import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1320px] flex-col items-start justify-center gap-3 px-5 min-[600px]:px-8">
      <h1 className="heading-page">없는 페이지예요</h1>
      <p className="copy text-soft-foreground">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Button asChild size="lg" className="mt-4">
        <Link href="/">홈으로 가기</Link>
      </Button>
    </main>
  );
}
