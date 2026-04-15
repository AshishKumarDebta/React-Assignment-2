import UserProfile from "./UserProfile";

function Dashboard() {
  return (
    <div>
      <UserProfile username="Ashish" age={23} isAdmin={true} />
      <UserProfile username="Prasanta" age={23} isAdmin={false} />
      <UserProfile username="Japu" age={23} isAdmin={false} />
    </div>
  );
}

export default Dashboard;