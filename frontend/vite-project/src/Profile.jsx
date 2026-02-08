import { useAuth0 } from "@auth0/auth0-react";

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div className="loading-text">Loading profile...</div>;
  }

  return (
    isAuthenticated && user ? (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <img 
          src={user.picture} 
          alt={user.name} 
          className="profile-picture"
          style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            objectFit: 'cover',
            border: '3px solid #63b3ed'
          }}
        />
        <div style={{ textAlign: 'center' }}>
          <div className="profile-name" style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            {user.name}
          </div>
          <div className="profile-email" style={{ fontSize: '1rem' }}>
            {user.email}
          </div>
        </div>
      </div>
    ) : null
  );
};

export default Profile;
