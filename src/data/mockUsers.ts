export interface AdminUser {
  id: string;
  name: string;
  email: string;
  papersSolved: number;
  joinedDate: string;
  status: 'Active' | 'Inactive';
}
export const USER_KPI_STATS = {
  totalUsers: 1247,
  activeToday: 89,
  newToday: 12,
  completionRate: '68%'
};
export const MOCK_ADMIN_USERS: AdminUser[] = [
  { id: 'u1', name: 'Kwame Asante', email: 'kwame.a@student.edu.gh', papersSolved: 154, joinedDate: '2023-09-12', status: 'Active' },
  { id: 'u2', name: 'Abena Mensah', email: 'abena.m@student.edu.gh', papersSolved: 142, joinedDate: '2023-10-05', status: 'Active' },
  { id: 'u3', name: 'Kofi Boakye', email: 'kofi.b@student.edu.gh', papersSolved: 138, joinedDate: '2023-11-20', status: 'Active' },
  { id: 'u4', name: 'Esi Osei', email: 'esi.o@student.edu.gh', papersSolved: 125, joinedDate: '2024-01-15', status: 'Active' },
  { id: 'u5', name: 'Yaw Appiah', email: 'yaw.a@student.edu.gh', papersSolved: 118, joinedDate: '2024-02-01', status: 'Active' },
  { id: 'u6', name: 'Ama Serwaa', email: 'ama.s@student.edu.gh', papersSolved: 110, joinedDate: '2024-02-10', status: 'Active' },
  { id: 'u7', name: 'Tetteh Quarshie', email: 'tetteh.q@student.edu.gh', papersSolved: 98, joinedDate: '2024-02-15', status: 'Active' },
  { id: 'u8', name: 'Efua Sutherland', email: 'efua.s@student.edu.gh', papersSolved: 92, joinedDate: '2024-03-01', status: 'Active' },
  { id: 'u9', name: 'Nana Konadu', email: 'nana.k@student.edu.gh', papersSolved: 88, joinedDate: '2024-03-05', status: 'Inactive' },
  { id: 'u10', name: 'Jojo Abotchie', email: 'jojo.a@student.edu.gh', papersSolved: 85, joinedDate: '2024-03-10', status: 'Active' },
  { id: 'u11', name: 'Akua Danso', email: 'akua.d@student.edu.gh', papersSolved: 76, joinedDate: '2024-03-12', status: 'Active' },
  { id: 'u12', name: 'Sarkodie King', email: 'sark.k@student.edu.gh', papersSolved: 64, joinedDate: '2024-03-15', status: 'Inactive' },
  { id: 'u13', name: 'Baaba Jnr', email: 'baaba.j@student.edu.gh', papersSolved: 55, joinedDate: '2024-03-20', status: 'Active' },
  { id: 'u14', name: 'Cynthia Mills', email: 'cynthia.m@student.edu.gh', papersSolved: 48, joinedDate: '2024-03-22', status: 'Active' },
  { id: 'u15', name: 'Dede Ayew', email: 'dede.a@student.edu.gh', papersSolved: 42, joinedDate: '2024-03-25', status: 'Active' },
];