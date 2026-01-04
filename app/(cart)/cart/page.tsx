import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function WishesPage() {
  return (
    <div className='flex flex-col items-center justify-center py-16'>
      <Image src='/shopocat.png' alt='Empty cart' width={150} height={150} />
      <h1 className='text-2xl font-semibold mt-5'>Savatingiz hozircha bo‘sh</h1>
      <p className='mt-4 text-center text-gray-600 max-w-md'>
        Bosh sahifadan boshlang — kerakli tovarni qidiruv orqali topishingiz
        yoki to‘plamlarni ko‘rishingiz mumkin
      </p>
      <Button
        className='mt-6 bg-gray-200 font-medium hover:bg-gray-300 transition'
        asChild
        variant='default'>
        <Link href='/'>Bosh sahifa</Link>
      </Button>
    </div>
  )
}
