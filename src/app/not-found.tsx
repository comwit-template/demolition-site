import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1320px] flex-col items-start justify-center gap-3 px-5 min-[600px]:px-8">
      <h1 className="heading-page">페이지를 찾을 수 없습니다</h1>
      <p className="copy text-soft-foreground">입력하신 주소를 확인해 주세요.</p>
      <Button asChild size="lg" className="mt-4">
        <Link href="/">홈으로 가기</Link>
      </Button>
    </main>
  );
}
