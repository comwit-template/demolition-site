import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-sign px-[8vw] text-sign-foreground">
      <h1 className="slanted sign-title origin-bottom-left">없는 페이지예요.</h1>
      <p className="sign-body text-sign-muted">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Button asChild size="lg" className="rounded-[3px]">
        <Link href="/">홈으로 가기</Link>
      </Button>
    </main>
  );
}
