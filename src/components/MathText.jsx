// Renders lightweight math markup: ^{...} becomes superscript and _{...}
// becomes subscript. Everything else is plain text (Unicode symbols included).

export default function MathText({ text }) {
  const nodes = [];
  const pattern = /(\^|_)\{([^{}]*)\}/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const Tag = match[1] === "^" ? "sup" : "sub";
    nodes.push(<Tag key={`m${key}`}>{match[2]}</Tag>);
    key += 1;
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));

  return <span className="math-text">{nodes}</span>;
}
