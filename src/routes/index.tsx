import { Products } from '@/components/Products'
import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
        <Products/>
    </div>
  )
}
