"use client";

import { useDebounce } from "@uidotdev/usehooks";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";

export function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search") ?? "";
  const [value, setValue] = useState(currentSearch);
  const debouncedValue = useDebounce(value, 500);
  const previousValue = useRef(debouncedValue);

  useEffect(() => {
    if (previousValue.current === debouncedValue) return;
    previousValue.current = debouncedValue;

    const query = new URLSearchParams(searchParams);
    if (debouncedValue) {
      query.set("search", debouncedValue);
    } else {
      query.delete("search");
    }

    const suffix = query.toString();
    router.replace(suffix ? `/workspace?${suffix}` : "/workspace");
  }, [debouncedValue, router, searchParams]);

  return (
    <div className="relative w-full">
      <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        aria-label="Search boards"
        className="w-full max-w-md rounded-full bg-background pl-9"
        placeholder="Search boards"
        onChange={(event) => setValue(event.target.value)}
        value={value}
      />
    </div>
  );
}
