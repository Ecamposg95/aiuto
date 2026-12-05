import { SitioPublico } from '@/components/SitioPublico'

export const dynamic = 'force-dynamic'

export default function LayoutPublico({ children }: { children: React.ReactNode }) {
  return <SitioPublico>{children}</SitioPublico>
}
