export type TextSelection = {
  value: string;
  start: number;
  end: number;
};

export function wrapSelection(
  { value, start, end }: TextSelection,
  before: string,
  after: string,
  placeholder: string,
): TextSelection {
  const selected = value.slice(start, end) || placeholder;
  const next =
    value.slice(0, start) + before + selected + after + value.slice(end);
  const from = start + before.length;

  return { value: next, start: from, end: from + selected.length };
}

export function insertLink(
  { value, start, end }: TextSelection,
  placeholder: string,
): TextSelection {
  const selected = value.slice(start, end) || placeholder;
  const url = "https://";
  const next =
    value.slice(0, start) + `[${selected}](${url})` + value.slice(end);
  const from = start + selected.length + 3;

  return { value: next, start: from, end: from + url.length };
}
