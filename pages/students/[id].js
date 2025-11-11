import { useRouter } from 'next/router';
import { Card } from 'antd';

const students = [
  { id: '1', name: 'Abigail Milka Kornelius', nis: 1001, major: 'IPA' },
  { id: '2', name: 'Albert', nis: 1002, major: 'Akuntansi' },
  { id: '3', name: 'Irene Djaya', nis: 1003, major: 'RPL' },
];

export default function StudentDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const student = students.find((s) => s.id === id);

  if (!student) return <p>Student not found.</p>;

  return (
    <Card title={student.name} style={{ width: 300 }}>
      <p><strong>Nis:</strong> {student.nis}</p>
      <p><strong>Major:</strong> {student.major}</p>
    </Card>
  );
}