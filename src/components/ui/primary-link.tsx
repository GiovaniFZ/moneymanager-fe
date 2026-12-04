import { Link, type Href } from 'expo-router'
import type { ReactNode } from 'react'
import { Pressable } from 'react-native'
import { Text } from './text'
import { cva, type VariantProps } from 'class-variance-authority'

const primaryLinkVariants = cva('rounded-md px-3 py-2', {
    variants: {
        variant: {
            default: 'bg-primary',
            active: 'bg-primary-foreground',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
})

const primaryLinkTextVariants = cva('font-medium', {
    variants: {
        variant: {
            default: 'text-primary-foreground',
            active: 'text-white',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
})

type PrimaryLinkProps = {
    href: Href
    children: ReactNode
} & VariantProps<typeof primaryLinkVariants>

export function PrimaryLink({ href, children, variant }: PrimaryLinkProps) {
    return (
        <Link href={href} asChild>
            <Pressable className={primaryLinkVariants({ variant })}>
                <Text className={primaryLinkTextVariants({ variant })}>{children}</Text>
            </Pressable>
        </Link>
    )
}
