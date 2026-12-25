// Sinh src/lib/api-types.ts từ api/openapi.yaml. Mỗi schema thành một interface có tên,
// trùng tên DTO ở backend, để TypeScript báo lỗi "type 'CartLine'" thay vì in cả danh sách trường.
import { writeFileSync } from "node:fs";
import openapiTS, { astToString } from "openapi-typescript";
import ts from "typescript";

const f = ts.factory;
const exported = [f.createModifier(ts.SyntaxKind.ExportKeyword)];
const isNamed = (name) => (member) => member.name.text === name;

const ast = await openapiTS(new URL("../api/openapi.yaml", import.meta.url), {
  // File gửi lên hoặc tải về: mặc định sinh ra `string`, mà trong code luôn là Blob hoặc File
  transform: (schema) => (schema.contentMediaType ? f.createTypeReferenceNode("Blob") : undefined),
});
const components = ast.find((node) => ts.isInterfaceDeclaration(node) && node.name.text === "components");
const schemas = components.members.find(isNamed("schemas")).type.members;

const named = schemas.map(({ name, type }) =>
  ts.isTypeLiteralNode(type)
    ? f.createInterfaceDeclaration(exported, name.text, undefined, undefined, type.members)
    : f.createTypeAliasDeclaration(exported, name.text, undefined, type),
);
const list = f.createInterfaceDeclaration(exported, "components", undefined, undefined, components.members.map((member) =>
  isNamed("schemas")(member)
    ? f.createPropertySignature(undefined, "schemas", undefined, f.createTypeLiteralNode(
        schemas.map(({ name }) => f.createPropertySignature(undefined, name, undefined, f.createTypeReferenceNode(name.text)))))
    : member,
));

const source = astToString([...ast.map((node) => (node === components ? list : node)), ...named]);
writeFileSync(
  new URL("../src/lib/api-types.ts", import.meta.url),
  "/** File sinh ra bằng `npm run api:types`, không sửa tay. */\n\n" + source.replace(/components\["schemas"\]\["(\w+)"\]/g, "$1"),
);
