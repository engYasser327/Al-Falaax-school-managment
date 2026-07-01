const StudentAvatar = ({ name }) => {
  const initials = name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
      {initials}
    </div>
  );
};

export default StudentAvatar;