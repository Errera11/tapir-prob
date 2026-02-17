export interface ProductModel {
  id: number
  name: string
  price: number
  image: string
}

export interface PaginatedProductModel extends PaginatedDataModel {
  products: ProductModel[]
}
