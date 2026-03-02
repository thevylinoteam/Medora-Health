"use client";
import React, { useEffect, useState } from 'react';
import { Box, Table, Text, Badge, ActionIcon, Menu, Group, SimpleGrid, Title, Button, TextInput, Loader } from '@mantine/core';
import { Search, Plus, MoreVertical, Edit, Trash, User, Phone, MapPin, Mail, ChevronRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientsAction, deletePatientAction } from '@/redux/actions/patient-action/patient-action';
import Sidebar from '@/components/Sidebar';
import { toast } from 'react-toastify';
import Link from 'next/link';

export default function ClientPatientsPage() {
  const [search, setSearch] = useState('');
  const dispatch = useDispatch() as any;
  const { patients = [], isLoading } = useSelector((state: any) => state.patient || {});
  const auth = useSelector((state: any) => state.auth || {});
  const user = auth && auth.user ? auth.user : null;

  useEffect(() => {
    if (user) {
      const adminId = user.role === 'admin' ? user.uid : user.adminId;
      if (adminId) { dispatch(fetchPatientsAction()); }
    }
  }, [user, dispatch]);

  if (!user) return <Box p={40} className='bg-[#0f172a] min-h-screen text-white'><Loader color='cyan' /></Box>;

  const filtered = (patients || []).filter((p: any) =>
    p.name?.toLowerCase().includes(search.toLowerCase()) || p.phone?.includes(search)
  );

  return (
    <div className='flex bg-[#020617] min-h-screen selection:bg-cyan-500/30'>
      <Sidebar />
      <main className='flex-1 p-4 md:p-8'>
        <Box mb={40} className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
          <div>
            <Title order={1} className='text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 font-extrabold text-3xl md:text-4xl tracking-tight'>Patients</Title>
            <Text c='dimmed' size='sm' mt={4}>Manage and view patient records</Text>
          </div>
          <Link href='/patients/create' passHref>
            <Button leftSection={<Plus size={18}/>} variant='gradient' gradient={{ from: 'emerald', to: 'cyan' }} size='md' radius='xl' className='shadow-lg shadow-emerald-500/20'>
              New Patient
            </Button>
          </Link>
        </Box>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing='lg' mb={40}>
          <StatCard icon={<User className='text-emerald-400'/>} title='Total' val={patients.length} color='emerald' />
          <StatCard icon={<Phone className='text-cyan-400'/>} title='Active' val={patients.length > 0 ? patients.length : 0} color='cyan' />
          <StatCard icon={<MapPin className='text-blue-400'/>} title='Visited' val={filtered.length} color='blue' />
          <StatCard icon={<Mail className='text-purple-400'/>} title='Growth' val={patients.length > 0 ? 1 : 0} color='purple' />
        </SimpleGrid>

        <Box className='bg-[#1e293b]/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6'>
          <TextInput placeholder='Search by name or phone...' leftSection={<Search size={16} />} mb={24} size='md' radius='xl' styles={{ input: { backgroundColor: 'rgba(255,255,255,0.03)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}} value={search} onChange={(e:any)=>setSearch(e.target.value)} />
          {isLoading ? (<Box py={100} ta='center'><Loader color='emerald' /></Box>) : filtered.length > 0 ? (
            <Box className='overflow-x-auto'>
              <Table variant='unstyled' verticalSpacing='lg' className='text-white'>
                <thead>
                  <tr className='text-slate-400 text-xs uppercase tracking-wider border-b border-white/5'>
                    <th className='pb-4 whitespace-nowrap'>Patient Info</th>
                    <th className='pb-4'>Contact</th>
                    <th className='pb-4'>Address</th>
                    <th className='pb-4 whitespace-nowrap text-right'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p: any) => (
                    <tr key={p.id} className='group border-b border-white/5 hover:bg-white/[0.02] transition-colors'>
                      <td className='py-5'>
                        <Group gap='sm'>
                          <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30 font-bold text-emerald-400'>{p.name?.[0]}</div>
                          <div>
                            <Text size='sm' fw={700} c='white'>{p.name}</Text>
                            <Badge size='xs' variant='outline' color={p.gender === 'male' ? 'blue' : 'pink'}>{p.gender} • {p.age || 'N/A'} yrs</Badge>
                          </div>
                        </Group>
                      </td>
                      <td>
                        <Text size='sm' fw={600} c='slate.2'>{p.phone}</Text>
                        <Text size='xs' c='dimmed'>{p.email || 'No email'}</Text>
                      </td>
                      <td>
                        <Text size='xs' className='max-w-[150px] truncate' c='dimmed'>{p.address || 'N/A'}</Text>
                      </td>
                      <td className='text-right'>
                        <Menu position='bottom-end' shadow='xl' radius='md'>
                          <Menu.Target><ActionIcon variant='subtle' color='gray'><MoreVertical size={16}/></ActionIcon></Menu.Target>
                          <Menu.Dropdown bg='#1e293b' border='1px solid rgba(255,255,255,0.1)'>
                            <Menu.Item leftSection={<ChevronRight size={14}/>} component={Link} href={`/patients/${p.id}`}>View History</Menu.Item>
                            <Menu.Item leftSection={<Edit size={14}/>} component={Link} href={`/patients/${p.id}/edit`}>Edit Record</Menu.Item>
                            <Menu.Item leftSection={<Trash size={14}/>} color='red' onClick={() => { if(window.confirm('Delete patient record?')) { dispatch(deletePatientAction(p.id)); toast.success('Deleted'); }}}>Delete</Menu.Item>
                          </Menu.Dropdown>
                        </Menu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Box>
          ) : (<Box py={100} ta='center'><Text c='dimmed'>No patients found</Text></Box>)}
        </Box>
      </main>
    </div>
  );
}

function StatCard({ icon, title, val, color }: any) {
  return (
    <Box p='xl' className='bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl hover:border-white/20 transition-all'>
      <Group justify='space-between' mb='md'>
        <div className={`p-2 rounded-xl bg-${color}-500/10`}>{icon}</div>
        <Badge color={color} variant='light' radius='sm'>Live</Badge>
      </Group>
      <Text size='sm' c='dimmed' fw={500}>{title}</Text>
      <Text size='28px' fw={800} mt={4} className='text-white'>{val}</Text>
    </Box>
  );
}
