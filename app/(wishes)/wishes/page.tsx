import Image from 'next/image'

export default function WishesPage() {
  return (
    <div className='flex flex-col items-center justify-center py-16'>
      <Image
        src='/empty-wishes.png'
        alt='Empty wishes'
        width={150}
        height={150}
      />
      <h1 className='text-2xl font-semibold mt-5'>
        Bu yerda sevimli tovarlaringizni saqlab qoʻyamiz
      </h1>
      <p className='mt-4 text-center text-gray-600 max-w-md'>
        Odatda buyurtma qiladigan yoki keyinroq sotib olishni istagan tovarlarda
        ♡ belgisini bosing
      </p>
    </div>
  )
}
