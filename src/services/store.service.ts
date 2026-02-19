import { fetchApi } from "./api";

export interface Product {
  store_product_id: number;
  name: string;
  description: string;
  price: number;
  old_price?: number;
  image: string;
  sku?: string;
  category?: string;
  warranty?: string;
  shipping?: string;
  specs?: { icon: string; title: string; desc: string }[];
  date_created: string;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
}

export interface Brand {
  id: number;
  name: string;
}

export const StoreService = {
  async getProducts(limit = 10): Promise<Product[]> {
    return await fetchApi<Product[]>(
      `/items/store_product?limit=${limit}&sort=-date_created`,
    );
  },

  async getProductById(id: number | string): Promise<Product> {
    return await fetchApi<Product>(`/items/store_product/${id}`);
  },

  async getCategories(): Promise<ProductCategory[]> {
    try {
      return await fetchApi<ProductCategory[]>("/items/store_category");
    } catch {
      return [
        { id: 1, name: "Todos", slug: "all" },
        { id: 2, name: "Calzado", slug: "calzado" },
        { id: 3, name: "Accesorios", slug: "accesorios" },
      ];
    }
  },

  async getBrands() {
    return fetchApi<Brand[]>(`/items/store_product_brand`);
  },

  async getBrandById(id: number) {
    return fetchApi<Brand>(`/items/store_product_brand/${id}`);
  },
};
