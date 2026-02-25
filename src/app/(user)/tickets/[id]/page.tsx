export default function TicketDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-brand-dark">Ticket #{params.id}</h1>
      <p className="text-gray-500">Ticket details will load here.</p>
    </>
  )
}
