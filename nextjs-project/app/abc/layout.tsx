export default function ABCLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <h1>This is the nav of ABC page</h1>
      {children}
    </>
  );
}                                     