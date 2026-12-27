
import { Button } from "@/components/ui/button"
import { shoesData } from "@/data/shoes-data"
import About from "@/pages/About"
import Location from "@/pages/About/Location"
import Member from "@/pages/About/Member"
import Detail from "@/pages/Detail"
import Home from "@/pages/Home"
import NotFound from "@/pages/NotFound"
import type { Shoe } from "@/types/shoes"
import { useState } from "react"
import { Route, Routes, useNavigate } from "react-router-dom"

function App() {
  const navigate = useNavigate()
  // 신발 정보를 저장할 스테이트
  const [products] = useState<Shoe[]>(shoesData)

  return (
    <div>
      {/* 상단 메뉴 - 시작 */}
      <header className="sticky top-0 z-10 flex items-center gap-4 bg-black px-6 py-3 text-white">
        <span className="text-lg font-bold">Sneakers Shop</span>
        <nav className="flex gap-1">
          <Button variant="ghost" onClick={() => { navigate('/') }}>Home</Button>
          <Button variant="ghost" onClick={() => { navigate('/detail') }}>Detail</Button>
          <Button variant="ghost" onClick={() => { navigate('/cart') }}>Cart</Button>
          <Button variant="ghost" onClick={() => { navigate('/about') }}>About</Button>
        </nav>
      </header>
      {/* 상단 메뉴 - 끝 */}
      {/* 라우터 달기 - 스프링의 컨트롤러 달기 */}
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/cart" element={<div>카트페이지입니다.</div>} />
        <Route path="/about" element={<About />} >
          <Route path="member" element={<Member />} />
          <Route path="location" element={<Location />} />
        </Route>
        {/* 페이지 없음은 맨 Route의 맨 밑에 붙인다. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
