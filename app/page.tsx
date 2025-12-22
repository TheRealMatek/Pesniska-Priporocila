import { BookList } from "@/components/book-list";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense>
      <BookList />
    </Suspense>
  );
}
