
"use client";

import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

interface RichTextProps {
  content: BlocksContent | null | undefined;
}

export default function RichText({
  content,
}: RichTextProps) {
  if (!content || content.length === 0) {
    return null;
  }

  return <BlocksRenderer content={content} />;
}
