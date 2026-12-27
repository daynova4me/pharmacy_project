import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

function Detail() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-8 p-6">
      <img src="https://zzzmini.github.io/images/shoes1.jpg" className="w-full" />
      <div className="space-y-2">
        <h4 className="text-xl font-bold">상품명</h4>
        <p>상품설명</p>
        <p>120000원</p>
        <Button variant="destructive">
          <ShoppingCart /> 주문하기
        </Button>
      </div>
    </div>
  )
}
export default Detail