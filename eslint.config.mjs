import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "import/no-cycle": "error",
      // const { id, ...rest } = product là cách bỏ bớt trường, không phải biến thừa
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }],
      "import/no-restricted-paths": ["error", { zones: [
        { target: "./src/lib", from: ["./src/features", "./src/components", "./src/app"] },
        { target: "./src/components", from: ["./src/features", "./src/app"] },
        { target: "./src/features", from: "./src/app" },
        { target: "./src/features/order", from: "./src/features/catalog", message: "catalog đã gọi order. Ghép hai khối ở app/." },
      ] }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
