import { defineConfig } from "vitest/config";

// Để test import được bằng "@/..." như trong code
export default defineConfig({ resolve: { tsconfigPaths: true } });
