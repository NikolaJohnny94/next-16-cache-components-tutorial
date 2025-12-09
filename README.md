# 🚀 Next.js 16 Cache Components Tutorial

A comprehensive tutorial project demonstrating Next.js 16's advanced caching features including explicit cache control, cache tags, cache lifecycle management, and different cache types (public, private, and remote).

## 🎯 Overview

This project serves as a complete learning resource for understanding Next.js 16's powerful caching system. It demonstrates real-world patterns for implementing efficient caching strategies in production applications.

## ✨ Features

- **Explicit Cache Control**: Learn how to use the `'use cache'` directive at different levels
- **Cache Tags**: Implement cache tagging for granular cache invalidation
- **Cache Lifecycle**: Master `cacheLife` with `stale` and `expire` options
- **Cache Types**: Explore public, private, and remote cache types
- **On-Demand Revalidation**: Implement `updateTag`, `revalidateTag`, and `revalidatePath`
- **Architecture Patterns**: Repository and service patterns for clean code organization

### 💻 Technologies used in this project: <br/>

<img src="./public/icons/nextjs.png" width="20px"/> [Next.js](https://nextjs.org/)
</br>
<img src="./public/icons/react.png" width="20px"/> [React.js](https://reactjs.org/)
</br>
<img src="./public/icons/typescript.png" width="20px"/> [TypeScript](https://www.typescriptlang.org/)
</br>
<img src="./public/icons/shadcn.jpg" width="20px"/> [shadcn/ui](https://ui.shadcn.com/)
</br>
<img src="./public/icons/tailwind.png" width="20px"/> [Tailwind](https://tailwindcss.com/)
</br>
<img src="./public/icons/zustand.png" width="20px"/> [Zustand](https://zustand.docs.pmnd.rs/getting-started/introduction)
</br>

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 📚 Tutorial Series

This repository accompanies a 6-part video tutorial series covering all aspects of Next.js 16 caching:

### Part 1: Introduction to Cache Components

- Overview of Next.js 16 caching system
- Live demonstration of the project in action

### Part 2: Use Cache Directive

- Component-level caching
- Function-level caching
- Page-level caching
- Top file-level caching
- cacheTag implementation

### Part 3: Cache Invalidation

- `updateTag` - Mark cache as stale
- `revalidateTag` - Force immediate revalidation
- `revalidatePath` - Invalidate specific paths
- Practical examples: deleting items, restoring deleted items, cache control buttons

### Part 4: Cache Lifecycle

- `cacheLife` function
- `stale` option for stale-while-revalidate
- `revalidate` - Automatic cache revalidation timing
- `expire` option for hard expiration
- Creating and using custom cache profile
- Combining cache lifecycle with tags

### Part 5: Private Cache

- `'use cache: private'` directive
- User-specific caching
- Session-based cache isolation
- Privacy and security considerations
- Real-world examples: personalized recommendations and remote item caching

### Part 6: Remote Cache

- `'use cache: remote'` directive
- Caching remote API responses (fetching item details from repository)
- Using cache tags with remote cache (`item-remote-${id}`)
- Setting expiration times for remote data (`cacheLife` with `expire` option)

## 🎥 YouTube Tutorial Videos

### 📺 Complete Playlist

[Watch the complete tutorial playlist](https://youtube.com/playlist?list=PLl3gtXwvXK4H2kMBDQRiwWFXAlZ5B1pRz&si=E_9BrvY10S9kS9qh)

### Individual Videos

- **Part 1**: [Introduction to Cache Components & Project Setup](https://youtu.be/H0vklshGq6c?si=fXnSC5SKWF2x7W7E)
- **Part 2**: [Use Cache Directive - Component, Function, Page & Top File Level](https://youtu.be/OT4p8gjATnc?si=7gJ5J5AgDna8Ahqw)
- **Part 3**: [Cache Invalidation - updateTag, revalidateTag & revalidatePath](https://youtu.be/g5zbH3QrvGk?si=et0lXtsCgnZOAqRn)
- **Part 4**: [cacheLife - Stale, Revalidate & Expire Options Explained](https://youtu.be/A5GKiK_LvuA?si=p2gHangpDMIeSWPv)
- **Part 5**: [Private Cache - User-Specific Caching with 'use cache: private'](https://youtu.be/N0H64sKfREA?si=4XzNzZcq_wLlzjCw)
- **Part 6**: [Remote Cache - 'use cache: remote' for API Responses](https://youtu.be/-aKhkM2oNK4?si=wmcJMhlAKX-nPziS)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
