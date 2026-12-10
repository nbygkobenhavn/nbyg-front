import JsonLd from "./JsonLd";

type SchemaNode = Record<string, unknown>;

interface SchemaJsonProps {
  schemaJson?: SchemaNode | Array<SchemaNode> | null;
  /** Додаткові типи, які сторінка вже генерує сама (напр. Article у блозі). */
  extraGeneratedTypes?: string[];
}

/**
 * Ці типи генеруються кодом: FAQPage і BreadcrumbList з видимого контенту
 * (FaqSection, Breadcrumbs), WebSite і компанія (#organization) глобально
 * в layout. З JSON із Sanity/дефолтної схеми їх прибираємо, щоб не було дублів.
 */
const TYPES_GENERATED_FROM_CONTENT = new Set([
  "FAQPage",
  "BreadcrumbList",
  "WebSite",
  "Organization",
  "LocalBusiness",
  "HomeAndConstructionBusiness",
  "GeneralContractor",
  "RoofingContractor",
]);

function isGeneratedType(node: SchemaNode, generated: Set<string>): boolean {
  const type = node["@type"];
  const types = Array.isArray(type) ? type : [type];
  return types.some((t) => typeof t === "string" && generated.has(t));
}

function stripGeneratedNodes(
  schema: SchemaNode | Array<SchemaNode>,
  generated: Set<string>
): SchemaNode | Array<SchemaNode> | null {
  if (Array.isArray(schema)) {
    const rest = schema.filter((node) => !isGeneratedType(node, generated));
    return rest.length ? rest : null;
  }

  if (Array.isArray(schema["@graph"])) {
    const graph = (schema["@graph"] as SchemaNode[]).filter(
      (node) => !isGeneratedType(node, generated)
    );
    return graph.length ? { ...schema, "@graph": graph } : null;
  }

  return isGeneratedType(schema, generated) ? null : schema;
}

/**
 * Компонент для додавання schema.org JSON-LD структурованих даних
 * @param schemaJson - JSON об'єкт зі структурованими даними (має бути завантажений на сервері)
 */
export function SchemaJson({
  schemaJson,
  extraGeneratedTypes = [],
}: SchemaJsonProps) {
  if (!schemaJson) {
    return null;
  }

  const generated = new Set([
    ...TYPES_GENERATED_FROM_CONTENT,
    ...extraGeneratedTypes,
  ]);
  const cleaned = stripGeneratedNodes(schemaJson, generated);
  if (!cleaned) {
    return null;
  }

  return <JsonLd data={cleaned} />;
}
