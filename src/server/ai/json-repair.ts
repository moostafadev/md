const CLOSERS: Record<string, string> = { "{": "}", "[": "]" };
const TRAILING_COMMA = /,\s*$/;
const STRING_TERMINATORS = new Set([",", "}", "]", ":"]);

function endsString(source: string, index: number) {
  let cursor = index + 1;

  while (cursor < source.length && /\s/.test(source[cursor])) {
    cursor += 1;
  }

  const next = source[cursor];

  return next === undefined || STRING_TERMINATORS.has(next);
}

export function repairJson(source: string) {
  const start = source.indexOf("{");

  if (start === -1) return source;

  const stack: string[] = [];
  let output = "";
  let inString = false;

  for (let index = start; index < source.length; index += 1) {
    const char = source[index];

    if (inString) {
      if (char === "\\") {
        output += char + (source[index + 1] ?? "");
        index += 1;
        continue;
      }

      if (char === '"') {
        if (endsString(source, index)) {
          inString = false;
          output += char;
        } else {
          output += '\\"';
        }

        continue;
      }

      if (char === "\n") {
        output += "\\n";
        continue;
      }

      if (char === "\r") continue;

      if (char === "\t") {
        output += "\\t";
        continue;
      }

      output += char;
      continue;
    }

    if (char === '"') {
      inString = true;
      output += char;
      continue;
    }

    if (char === "{" || char === "[") {
      stack.push(CLOSERS[char]);
      output += char;
      continue;
    }

    if (char === "}" || char === "]") {
      const depth = stack.lastIndexOf(char);

      if (depth === -1) continue;

      output = output.replace(TRAILING_COMMA, "");

      while (stack.length - 1 > depth) {
        output += stack.pop();
      }

      stack.pop();
      output += char;

      if (stack.length === 0) return output;

      continue;
    }

    output += char;
  }

  if (inString) output += '"';

  output = output.replace(TRAILING_COMMA, "");

  while (stack.length > 0) {
    output += stack.pop();
  }

  return output;
}
