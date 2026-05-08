import type { User } from "../types/user";

const UserTable = ({ users }: { users: User[] }) => {
  return (
    <>
    <table className="w-full mt-4 border">
      <thead className="bg-gray-200 dark:bg-gray-700">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Blood</th>
          <th>Weight</th>
        </tr>
      </thead>

     
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="text-center border-t">
            <td>{u.id}</td>
            <td>{u.firstName}</td>
            <td>{u.age}</td>
            <td>{u.gender}</td>
            <td>{u.bloodGroup}</td>
            <td>{u.weight}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  );
};

export default UserTable;