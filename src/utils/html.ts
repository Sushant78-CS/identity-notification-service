const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const escapeHtml = (value: string): string => {
  return value.replace(/[&<>"']/g, (character) => {
    return htmlEntities[character] ?? character;
  });
};
