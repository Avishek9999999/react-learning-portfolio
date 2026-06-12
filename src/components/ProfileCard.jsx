function ProfileCard(props) {
  return (
    <div className="profile-card">
      <div className="avatar">
        {props.name.charAt(0)}
      </div>

      <h2>{props.name}</h2>

      <p>
        <strong>Student ID:</strong> {props.studentId}
      </p>

      <p>
        <strong>Course:</strong> {props.course}
      </p>

      <p>
        <strong>University:</strong> {props.university}
      </p>
    </div>
  );
}

export default ProfileCard;