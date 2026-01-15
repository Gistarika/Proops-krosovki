import { Cards } from "./Cards"


export const Products = () => {
  return (
    <div className="bg-[#2A5AF7] size-full h-[1440px] py-[50px]">
      <div className="container">
            <h1 className="text-[#FFFFFF] text-[64px] font-medium">Products</h1>


            <div className="grid grid-cols-3 gap-15">
              <Cards
                cardbg="bg-[#CBCBCB]"
                btnbg="bg-[#A5A5A5]"
              />
              <Cards
               cardbg="bg-[#5CA7FF]"
                btnbg="bg-[#FFC700]"
              />
              <Cards
                cardbg="bg-[#D083FF]"
                btnbg="bg-[#00FFB2]"
              />
              <Cards
                cardbg="bg-[#FF99E2]"
                btnbg="bg-[#FFC700]"
              />
              <Cards
               cardbg="bg-[#CBCBCB]"
                btnbg="bg-[#00FFB2]"
              />
              <Cards
               cardbg="bg-[#5CFF62]"
                btnbg="bg-[#FFC700]"
              />
            </div>
      </div>
    </div>
  )
}
