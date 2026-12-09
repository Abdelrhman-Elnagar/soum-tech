export type TermsListItem = string | { text: string; children: string[] };

export type TermsBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: TermsListItem[] };

export type TermsSection = {
  id: string;
  title: string;
  blocks: TermsBlock[];
};