function UserProfile({ username, age, isAdmin = false }) {
  return (
    <div>
      <p>Name: {username}</p>
      <p>Age: {age}</p>
      <p>Admin: {isAdmin ? "Yes" : "No"}</p>
    </div>
  );
}

export default UserProfile;