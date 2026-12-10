
export interface Wine {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  summary: string | null;
  wineType: "tinto" | "blanco" | "rosado" | "espumoso";
  featured: boolean | null;
  sortOrder: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface WinesResponse {
  data: Wine[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
