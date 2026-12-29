type Props = {
  params: Promise<{
    id: string;
  }>;
};

const PropertiesDetails = async ({ params }: Props) => {
  const { id } = await params;
  return (
    <main>
      <h1> Properties Details</h1>
      <p>Property Id: {id}</p>
    </main>
  );
};

export default PropertiesDetails;
