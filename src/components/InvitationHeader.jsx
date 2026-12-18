export default function InvitationHeader({ config }) {
  if (!config) return null;

  const { invitation } = config;

  return (
    <div
      className="relative h-96 rounded-lg overflow-hidden mb-8 bg-cover bg-center shadow-medium"
      style={{
        backgroundImage: invitation?.backgroundImage
          ? `url('${invitation.backgroundImage}')`
          : 'linear-gradient(135deg, #F5D7D3 0%, #D4E4D4 100%)',
      }}
    >
    </div>
  );
}
