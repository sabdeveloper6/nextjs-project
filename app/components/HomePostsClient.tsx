"use client";

import { Suspense } from "react";
import HomePostsList from "./HomePostsList";

export default function HomePostsClient() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading…</div>}>
      <HomePostsList />
    </Suspense>
  );
}

