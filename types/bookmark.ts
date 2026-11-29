import type { Article } from "./article";

export interface Bookmark {
  id: string;
  articleId: string;
  article: Article;
  createdAt: string;
}
