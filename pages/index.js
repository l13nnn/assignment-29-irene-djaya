import { Table, Button } from 'antd';
import { useRouter } from 'next/router';

const students = [
  { id: '1', name: 'Abigail Milka Kornelius', nis: 1001, major: 'IPA' },
  { id: '2', name: 'Albert', nis: 1002, major: 'Akuntansi' },
  { id: '3', name: 'Irene Djaya', nis: 1003, major: 'RPL' },
];

export default function StudentListPage() {
  const router = useRouter();

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Nis', dataIndex: 'nis', key: 'nis' },
    { title: 'Major', dataIndex: 'major', key: 'major' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" onClick={() => router.push(`/students/${record.id}`)}>
          View Details
        </Button>
      ),
    },
  ];

  return <Table dataSource={students} columns={columns} rowKey="id" />;
}