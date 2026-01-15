import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"


interface Props {
 cardbg: string,
 btnbg: string
}


export const Cards = ({
  cardbg,
  btnbg,
}: Props) => {
  return (
    <div>
       <Card className={cardbg}>
  <CardHeader>
    <div>
      <img src="/images/Picture.png" alt="" />
    </div>
    <CardTitle>NIKE AIR FORCE 1 `07 (white/black) <br /> $89.99</CardTitle>
    <CardDescription>I lost left shoe, don’t need this one anymore. <br /> Please buy it.</CardDescription>

  </CardHeader>
  <CardContent>
        <Button className={btnbg} variant="outline"><img src="/images/Cart.png" alt="" /> Add to cart</Button>
  </CardContent>
</Card>
    </div>
  )
}
