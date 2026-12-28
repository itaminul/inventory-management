export interface Product {
  id?: number | string;
  product_name?: string;
  product_description?: string;
  product_code?: string;
  manufacturer_date?: string;
  product_price?: number;
  product_image?: {
    url?: string;
  };
  customer_id?: number;
  customer?: {
    id?: number;
    customer_code?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
}
