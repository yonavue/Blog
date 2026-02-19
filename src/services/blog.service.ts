import { fetchApi } from "./api";

export interface Post {
  post_id: number;

  user_created: string; // UUID
  date_created: string; // ISO date
  user_updated: string; // UUID
  date_updated: string; // ISO date

  thumbnail: string | null;

  title: string;
  slug: string | null;
  content: string; // HTML string

  source: string | null;

  has_comment: boolean;
  indexing: boolean;
  verified: boolean;

  status: "DRAFT" | "PUBLISH" | "ARCHIVED";

  date_scheduled: string | null;

  views: number;
  comment_count: number;

  seo_title: string | null;
  summary: string;
  seo_summary: string | null;

  web_site_id: number;

  post_parent_id: number | null;
  post_parent_ids: number[];

  post_tag_id: number[];
  post_category_id: number[];
}

export interface ApiResponse<T> {
  data: T[];
}

export interface Tag {
  post_tag_id: number;
  user_created: string;
  date_created: string;
  user_updated: string;
  date_updated: string;
  tag: string;
  slug: string;
  description: string | null;
  web_site_id: number;
}

export interface Category {
  post_category_id: number;
  user_created: string;
  date_created: string;
  user_updated: string;
  date_updated: string;
  title: string;
  slug: string;
  seo_title: string | null;
  thumbnail: string | null;
  post_category_related_id: number | null;
  description: string | null;
  seo_description: string | null;
  web_site_id: number;
  post_category_child_ids: number[];
}

export const BlogService = {
  async getPosts(limit = 10, sort = "-date_created") {
    return fetchApi<Post[]>(`/items/post?limit=${limit}&sort=${sort}`);
  },

  async getPostById(id: number | string) {
    return fetchApi<Post>(`/items/post/${id}`);
  },

  async getTags(limit = 10, sort = "-date_created") {
    return fetchApi<Tag[]>(`/items/post_tag?limit=${limit}&sort=${sort}`);
  },

  async getTagById(id: number | string) {
    return fetchApi<Tag>(`/items/post_tag/${id}`);
  },

  async getCategories() {
    return fetchApi<Category[]>(`/items/post_category`);
  },

  async getCategoryById(id: number | string) {
    return fetchApi<Category>(`/items/post_category/${id}`);
  },
};
