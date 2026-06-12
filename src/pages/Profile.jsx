import ProfileCard from "../components/ProfileCard";

function Profile() {
  const members = [
    {
      name: "Avishek Khatri",
      studentId: "2530043",
      course: "IT",
      university: "Ulsan College",
    },
    {
      name: "Swikar Kafle",
      studentId: "2530044",
      course: "IT",
      university: "Ulsan College",
    },
  ];

  return (
    <div>
      <h1>Team Members</h1>

      <div className="profile-container">
        {members.map((member, index) => (
          <ProfileCard
            key={index}
            name={member.name}
            studentId={member.studentId}
            course={member.course}
            university={member.university}
          />
        ))}
      </div>
    </div>
  );
}

export default Profile;