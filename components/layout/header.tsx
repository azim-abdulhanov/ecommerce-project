import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className='w-full bg-white'>
      <div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center'>
        {/* Logo */}
        <Link href='/'>
          <Image
            className='w-48 object-contain'
            src='/logo.png'
            alt='Logo image'
            width={200}
            height={200}
          />
        </Link>
      </div>
    </header>
  )
}
