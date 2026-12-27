import Product from "@/components/Product"
import bgImg from '@/images/bg.png'
import type { Shoe } from "@/types/shoes"

type HomeProps = {
  products: Shoe[]
}

function Home({ products }: HomeProps) {
  return (
    <>
      {/* 대문사진 - 시작 */}
      <div className="h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg})` }} />
      {/* 대문사진 - 끝 */}
      {/* 상품 배열 - 시작 */}
      <div className="mx-auto grid max-w-5xl grid-cols-3 gap-6 p-6">
        {products.map(shoe => (
          <Product shoe={shoe} />
        ))}
      </div>
      {/* 상품 배열 - 끝 */}
    </>
  )
}
export default Home