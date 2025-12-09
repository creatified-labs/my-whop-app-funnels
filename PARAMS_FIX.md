# Next.js 15+ Params Fix

## Error
```
Path parameters result in path with invalid segments:
Value of type Undefined is not a valid path parameter
/companies/undefined
```

## Root Cause
In Next.js 15+, the `params` prop in dynamic routes is now a **Promise** that must be awaited before accessing route parameters.

## Fix Applied

### Before (Next.js 14 style):
```tsx
type DashboardPageProps = {
  params: { companyId: string };
};

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { companyId } = params; // ❌ params is a Promise, companyId is undefined
  // ...
}
```

### After (Next.js 15+ style):
```tsx
type DashboardPageProps = {
  params: Promise<{ companyId: string }>; // ✅ Params is now a Promise
};

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { companyId } = await params; // ✅ Await the params Promise
  // ...
}
```

## Files Updated
- ✅ `/app/dashboard/[companyId]/page.tsx` - Fixed
- ✅ `/app/experiences/[experienceId]/page.tsx` - Already correct

## Next.js 15+ Breaking Changes
This is part of Next.js 15's move to make more APIs async for better performance:
- `params` is now a Promise
- `searchParams` is now a Promise
- `headers()` returns a Promise
- `cookies()` returns a Promise

## Testing
1. Navigate to `/dashboard/[companyId]` route
2. Verify company data loads correctly
3. No "undefined" errors in console
4. Build succeeds: `pnpm build`

## Reference
- [Next.js 15 Upgrade Guide](https://nextjs.org/docs/app/building-your-application/upgrading/version-15)
