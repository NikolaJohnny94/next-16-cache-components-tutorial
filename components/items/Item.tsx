//Core
import Link from 'next/link'
//Components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
//Components
import { DeleteButton } from './ui/delete-button'
//Utils
import { cn } from '@/lib/utils/tailwind/tailwind.util'
//Types
import type { Item } from '@/lib/types/items/items.type'

type Props = {
  item: Item
  type?: 'item' | 'cached' | 'recommendation' | 'details'
}

export const ItemCard = ({ item, type = 'item' }: Props) => {
  return (
    <Card
      key={item.id}
      className={cn(
        'relative w-[300px] dark:bg-slate-900 shadow-lg dark:shadow-slate-800 ',
        type === 'cached' && 'bg-slate-700 dark:bg-slate-700',
        type === 'recommendation' && 'bg-green-700 dark:bg-green-700'
      )}
    >
      {type === 'item' && (
        <DeleteButton item={{ id: item.id, title: item.title }} />
      )}
      <CardHeader>
        <CardTitle
          className={cn(
            'line-clamp-1 max-w-[230px]',
            type === 'cached' && 'text-white',
            type === 'recommendation' && 'text-white'
          )}
        >
          {item.id}
          {')'}{' '}
          {type === 'cached'
            ? item.title.charAt(0).toUpperCase() + item.title.slice(1)
            : item.title}
        </CardTitle>
        <CardDescription
          className={cn(
            type === 'cached' && 'text-gray-300',
            type === 'recommendation' && 'text-gray-300'
          )}
        >
          {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
        </CardDescription>
      </CardHeader>
      {(type === 'item' || type === 'details') && (
        <CardContent>
          <p className='text-sm text-foreground/80 line-clamp-2'>
            {item.description}
          </p>
        </CardContent>
      )}
      {type === 'item' && (
        <CardFooter>
          <Link
            prefetch={true}
            href={`/item/${item.id}`}
            title={`View details for ${item.title}`}
          >
            View details
          </Link>
        </CardFooter>
      )}
    </Card>
  )
}
