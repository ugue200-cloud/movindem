export const dynamic = " force-dynamic;
export default async function Page({ params }: { params: Promise<{ ville: string }> }) {
  const { ville } = await params;
  return <main><h1>Démenagement {ville}</h1></main>;
}
