
import ActionButtons from "./ActionButtons ";
import StatusBadge from "./StatusBadge ";
import StudentAvatar from "./StudentAvatar ";

const StudentRow = ({
  student,
  onEdit,
  onDelete,
}) => {
  return (
    <tr className="border-b hover:bg-gray-50">

      <td className="px-6 py-4">

        <div className="flex items-center gap-3">

          <StudentAvatar
            name={student.fullName}
          />

          <span className="font-semibold">
            {student.fullName}
          </span>

        </div>

      </td>

      <td className="px-6 py-4">

        <p>{student.email}</p>

        <small className="text-gray-500">
          {student.phone}
        </small>

      </td>

      <td className="px-6 py-4">
        {student.className}
      </td>

      <td className="px-6 py-4">
        {student.Gender}
      </td>

      <td className="px-6 py-4">
        <StatusBadge
          status={student.statuses}
        />
      </td>

      <td className="px-6 py-4">

        <ActionButtons
          onEdit={() => onEdit(student)}
          onDelete={() => onDelete(student.studentId)}
        />

      </td>

    </tr>
  );
};

export default StudentRow;