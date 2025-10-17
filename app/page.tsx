import { getProducts } from "@/actions/products"
import ProductsGRid from "@/components/ProductsGRid"


export default async function Home() {
  const products = await getProducts()
  return (<div><ProductsGRid products={products} />
  </div>)
}