import JsonLd from "./JsonLd";

type SchemaNode = Record<string, unknown>;

interface SchemaJsonProps {
  schemaJson?: SchemaNode | Array<SchemaNode> | null;
}

/**
 * Ці типи генеруються з видимого контенту сторінки (FaqSection, Breadcrumbs),
 * тому з JSON із Sanity/дефолтної схеми їх прибираємо, щоб не було дублів.
 */
const TYPES_GENERATED_FROM_CONTENT = new Set(["FAQPage", "BreadcrumbList"]);

function isGeneratedType(node: SchemaNode): boolean {
  const type = node["@type"];
  const types = Array.isArray(type) ? type : [type];
  return types.some(
    (t) => typeof t === "string" && TYPES_GENERATED_FROM_CONTENT.has(t)
  );
}

function stripGeneratedNodes(
  schema: SchemaNode | Array<SchemaNode>
): SchemaNode | Array<SchemaNode> | null {
  if (Array.isArray(schema)) {
    const rest = schema.filter((node) => !isGeneratedType(node));
    return rest.length ? rest : null;
  }

  if (Array.isArray(schema["@graph"])) {
    const graph = (schema["@graph"] as SchemaNode[]).filter(
      (node) => !isGeneratedType(node)
    );
    return graph.length ? { ...schema, "@graph": graph } : null;
  }

  return isGeneratedType(schema) ? null : schema;
}

/**
 * Компонент для додавання schema.org JSON-LD структурованих даних
 * @param schemaJson - JSON об'єкт зі структурованими даними (має бути завантажений на сервері)
 */
export function SchemaJson({ schemaJson }: SchemaJsonProps) {
  if (!schemaJson) {
    return null;
  }

  const cleaned = stripGeneratedNodes(schemaJson);
  if (!cleaned) {
    return null;
  }

  return <JsonLd data={cleaned} />;
}
