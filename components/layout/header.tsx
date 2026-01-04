'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from '@/components/ui/input-group'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { catalogData } from '@/data/catalog'
import {
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const categories = Object.keys(catalogData)
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [catalogOpen, setCatalogOpen] = useState(false)

  return (
    <header className='w-full bg-white'>
      <div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center gap-x-5'>
        {/* Logo */}
        <Link href='/'>
          <Image
            className='w-52 h-11 object-contain'
            src='/logo.png'
            alt='Logo image'
            width={208}
            height={44}
          />
        </Link>

        <Popover open={catalogOpen} onOpenChange={setCatalogOpen}>
          <PopoverTrigger asChild>
            <Button
              className='flex items-center gap-x-2 bg-blue-100 hover:bg-blue-200 transition h-11 rounded-md cursor-pointer font-medium text-blue-600'
              variant='default'>
              {catalogOpen ? (
                <X className='w-5 h-5' />
              ) : (
                <Menu className='w-5 h-5' />
              )}
              <span>Katalog</span>
            </Button>
          </PopoverTrigger>

          <PopoverContent
            className='fixed inset-0 top-3 w-screen h-screen px-0 py-0 border border-gray-100 bg-white z-50 overflow-hidden shadow-2xl rounded-none'
            align='start'>
            <div className='flex h-full'>
              {/* LEFT SIDE */}
              <div className='w-60 border-r border-r-slate-200 overflow-y-auto'>
                {categories.map(cat => (
                  <div
                    key={cat}
                    onMouseEnter={() => setActiveCategory(cat)}
                    className={`flex items-center justify-between cursor-pointer px-3 py-2 text-sm
                  ${
                    activeCategory === cat
                      ? 'bg-gray-100 font-medium text-blue-700'
                      : 'text-gray-800 hover:bg-gray-50'
                  }
                `}>
                    {cat}
                    <ChevronRight className='w-4 h-4' />
                  </div>
                ))}
              </div>

              {/* RIGHT SIDE */}
              <div className='w-full px-6 py-3'>
                <h2 className='flex items-center gap-x-1 mb-6 text-xl font-medium'>
                  {activeCategory}
                  <ChevronRight className='w-6 h-6' />
                </h2>

                <div className='flex gap-12 overflow-y-auto h-full'>
                  {Object.entries(catalogData[activeCategory] || {}).map(
                    ([sectionTitle, items]) => (
                      <div key={sectionTitle}>
                        <h3 className='mb-3 font-medium'>{sectionTitle}</h3>
                        <ul className='space-y-2 text-sm text-gray-500'>
                          {items.map(item => (
                            <li
                              key={item}
                              className='cursor-pointer hover:text-blue-600'
                              onClick={() => setCatalogOpen(false)}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <InputGroup className='w-full max-w-md h-11 rounded-md shadow-transparent border-gray-200'>
          <InputGroupInput
            className='px-4 text-gray-900 shadow-transparent focus:ring-transparent placeholder:text-gray-400'
            placeholder='Mahsulotlar va turkumlar izlash'
          />
          <InputGroupAddon align='inline-end'>
            <InputGroupButton
              className='bg-gray-100 text-gray-800 rounded-md cursor-pointer'
              variant='default'>
              <Search />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <div className='flex items-center gap-x-1'>
          <Dialog>
            <form>
              <DialogTrigger asChild>
                <Button
                  className='h-10 flex items-center gap-x-2 text-gray-800 hover:bg-gray-200 transition rounded-md cursor-pointer'
                  variant='default'>
                  <User />
                  <span>Kirish</span>
                </Button>
              </DialogTrigger>
              <DialogContent className='bg-white sm:w-110 border-0 rounded-md shadow-md'>
                <DialogHeader>
                  <DialogTitle className='text-center text-[25px] font-sans'>
                    Uzum Market`ga kirish
                  </DialogTitle>
                </DialogHeader>
                <Input
                  className='h-12 mt-4 rounded-xl shadow-transparent'
                  name='name'
                  type='tel'
                  defaultValue='+998 00 000-00-00'
                />
                <DialogFooter>
                  <div className='flex flex-col'>
                    <Button
                      className='w-full h-12 mt-3 bg-blue-600 hover:bg-blue-700 transition text-white text-3xl font-semibold rounded-xl cursor-pointer'
                      type='submit'>
                      Kodni olish
                    </Button>

                    <div className='flex flex-col items-center mt-10 text-sm text-center text-gray-600 gap-y-1 font-sans'>
                      <p>Davom etgan holda men</p>
                      <Link className='underline hover:text-blue-600' href='#'>
                        shaxsga doir ma`lumotlarni qayta ishlash siyosati va
                        Uzum ID ommaviy oferta bilan rozi bo`laman
                      </Link>
                      <Link className='underline hover:text-blue-600' href='#'>
                        Uzum ID nima?
                      </Link>
                    </div>
                  </div>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>

          <Link href='/wishes'>
            <Button
              className='h-10 flex items-center gap-x-2 text-gray-800 hover:bg-gray-200 transition rounded-md cursor-pointer'
              variant='default'>
              <Heart />
              <span>Saralangan</span>
            </Button>
          </Link>
          <Link href='/cart'>
            <Button
              className='h-10 flex items-center gap-x-2 text-gray-800 hover:bg-gray-200 transition rounded-md cursor-pointer'
              variant='default'>
              <ShoppingBag />
              <span>Savat</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
