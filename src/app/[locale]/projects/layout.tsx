import { SubpageChrome } from "@/components/layout/SubpageChrome";

export default async function ProjectsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <SubpageChrome locale={locale}>{children}</SubpageChrome>;
}
