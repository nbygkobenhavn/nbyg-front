interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

/**
 * Рендерить JSON-LD звичайним <script>, щоб розмітка була в серверному HTML.
 * Не використовуйте next/script для ld+json: він вставляє скрипт на клієнті,
 * і краулери без JS (та частина AI-ботів) схему не бачать.
 */
export default function JsonLd({ data }: JsonLdProps) {
  let json: string;
  try {
    // Екрануємо "<", щоб вміст із CMS не міг закрити тег </script>
    json = JSON.stringify(data).replace(/</g, "\\u003c");
  } catch {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
