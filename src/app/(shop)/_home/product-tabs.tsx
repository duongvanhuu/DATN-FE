"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";

/** Nội dung từng mục dựng sẵn ở server, ở đây chỉ đổi qua lại. */
export function ProductTabs({ tabs }: { tabs: { id: string; label: string; content: ReactNode }[] }) {
  return (
    <Tabs.Root defaultValue={tabs[0]?.id}>
      <Tabs.List className="flex bg-card sm:rounded-t-lg">
        {tabs.map(({ id, label }) => (
          <Tabs.Tab key={id} value={id} className="min-h-12 flex-1 border-b-3 border-transparent px-2 text-[15px] font-medium hover:text-primary data-active:border-primary data-active:text-primary max-sm:text-sm">
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map(({ id, content }) => (
        <Tabs.Panel key={id} value={id} className="pt-2 max-sm:px-1.5">
          {content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
