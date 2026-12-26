"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";

import { RailHead } from "@/components/section-head";

/** Nội dung từng mục dựng sẵn ở server, ở đây chỉ đổi qua lại. */
export function ProductTabs({ tabs }: { tabs: { id: string; label: string; content: ReactNode }[] }) {
  return (
    <Tabs.Root defaultValue={tabs[0]?.id}>
      <RailHead title="Gợi ý hôm nay" className="max-sm:h-11 max-sm:basis-full max-sm:px-0">
        <Tabs.List className="flex h-full gap-1 max-sm:flex-1 max-sm:gap-0">
          {tabs.map(({ id, label }) => (
            <Tabs.Tab key={id} value={id} className="h-full px-4 text-[13px] font-medium hover:text-primary data-active:bg-primary-soft data-active:font-bold data-active:text-primary-dark max-sm:flex-1 max-sm:px-2">
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </RailHead>
      {tabs.map(({ id, content }) => (
        <Tabs.Panel key={id} value={id}>
          {content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
