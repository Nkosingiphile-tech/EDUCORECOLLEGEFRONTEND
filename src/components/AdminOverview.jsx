import React, { useMemo } from 'react';
import { 
  Group, 
  Paper, 
  SimpleGrid, 
  Text, 
  Button, 
  Avatar, 
  Table, 
  Badge, 
  Title,
  Box
} from '@mantine/core';
import { 
  IconUsersGroup, 
  IconBriefcase, 
  IconBook, 
  IconBooks 
} from '@tabler/icons-react';
import { DonutChart, BarChart } from '@mantine/charts';
import '@mantine/charts/styles.css'; // Required for charts to render correctly

export const AdminOverview = ({ lecturers, students, courses, modules, departments = [], onAssignUsers, onListUsers }) => {
  
  // ==========================================
  // 1. TOP STAT CARDS DATA
  // ==========================================
  const statsData = [
    { title: 'Total Lecturers', value: lecturers?.length || 0, icon: IconBriefcase, color: 'blue' },
    { title: 'Total Students', value: students?.length || 0, icon: IconUsersGroup, color: 'teal' },
    { title: 'Total Courses', value: courses?.length || 0, icon: IconBook, color: 'cyan' },
    { title: 'Total Modules', value: modules?.length || 0, icon: IconBooks, color: 'orange' }
  ];

  // ==========================================
  // 2. CHART DATA PROCESSING
  // ==========================================
  
  // Prepare data for Donut Chart: Courses per Department
  const departmentChartData = useMemo(() => {
    if (!courses?.length || !departments?.length) return [];
    
    // Create a map to count courses per department ID
    const counts = courses.reduce((acc, course) => {
      const deptId = course.departmentId;
      if (deptId) {
        acc[deptId] = (acc[deptId] || 0) + 1;
      }
      return acc;
    }, {});

    // Colors to cycle through for the chart slices
    const colors = ['blue.6', 'teal.6', 'violet.6', 'grape.6', 'pink.6', 'orange.6'];

    return Object.keys(counts).map((deptId, index) => {
      const dept = departments.find(d => String(d.id) === String(deptId));
      return {
        name: dept ? dept.code : 'Unknown',
        value: counts[deptId],
        color: colors[index % colors.length]
      };
    });
  }, [courses, departments]);

  // Prepare data for Bar Chart: Modules per Course
  const courseModulesData = useMemo(() => {
    if (!courses?.length || !modules?.length) return [];

    const counts = modules.reduce((acc, mod) => {
      const courseId = mod.courseId;
      if (courseId) {
        acc[courseId] = (acc[courseId] || 0) + 1;
      }
      return acc;
    }, {});

    // Take top 5 courses to keep the chart clean
    return Object.keys(counts).slice(0, 5).map(courseId => {
      const course = courses.find(c => String(c.id) === String(courseId));
      return {
        course: course ? course.courseCode : 'Unknown',
        Modules: counts[courseId]
      };
    });
  }, [courses, modules]);

  // ==========================================
  // 3. TABLE DATA
  // ==========================================
  const recentLecturers = lecturers?.slice(-3).reverse() || []; 
  const recentStudents = students?.slice(-3).reverse() || [];

  return (
    <Box>
      {/* Header Area */}
      <Group justify="space-between" align="center" mb="xl">
        <Title order={2}>Dashboard Overview</Title>
        <Group>
          <Button variant="outline" onClick={onAssignUsers}>Assign Users</Button>
          <Button variant="default" onClick={onListUsers}>List Users</Button>
        </Group>
      </Group>
      
      {/* Statistics Grid */}
      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} mb="xl">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          return (
            <Paper withBorder p="md" radius="md" key={stat.title}>
              <Group justify="space-between">
                <Text size="xs" c="dimmed" fw={700} tt="uppercase">{stat.title}</Text>
                <Icon size={22} stroke={1.5} color={`var(--mantine-color-${stat.color}-6)`} />
              </Group>
              <Group align="flex-end" gap="xs" mt={25}>
                <Text fz="xl" fw={700} style={{ fontSize: '1.8rem' }}>{stat.value}</Text>
              </Group>
            </Paper>
          );
        })}
      </SimpleGrid>

      {/* Analytics Charts Grid */}
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg" mb="xl">
        {/* Donut Chart */}
        <Paper withBorder p="md" radius="md">
          <Title order={4} mb="xl">Courses per Department</Title>
          {departmentChartData.length > 0 ? (
            <Group justify="center">
              <DonutChart 
                data={departmentChartData} 
                size={200} 
                thickness={20} 
                withTooltip
                tooltipDataSource="segment"
              />
            </Group>
          ) : (
            <Text c="dimmed" ta="center" py="xl">Add courses and assign them to departments to see data.</Text>
          )}
        </Paper>

        {/* Bar Chart */}
        <Paper withBorder p="md" radius="md">
          <Title order={4} mb="xl">Modules per Course</Title>
          {courseModulesData.length > 0 ? (
            <BarChart
              h={200}
              data={courseModulesData}
              dataKey="course"
              series={[{ name: 'Modules', color: 'blue.6' }]}
              tickLine="y"
              withTooltip
            />
          ) : (
            <Text c="dimmed" ta="center" py="xl">Add modules and assign them to courses to see data.</Text>
          )}
        </Paper>
      </SimpleGrid>

      {/* Recent Users Tables Grid */}
      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="lg">
        {/* Recent Lecturers Panel */}
        <Paper withBorder p="md" radius="md">
          <Title order={4} mb="md">Recently Added Lecturers</Title>
          {recentLecturers.length === 0 ? (
            <Text c="dimmed" fz="sm">No lecturers found</Text>
          ) : (
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Lecturer</Table.Th>
                  <Table.Th>Email</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {recentLecturers.map((lecturer) => (
                  <Table.Tr key={lecturer.id}>
                    <Table.Td>
                      <Text fz="sm" fw={500}>{lecturer.firstName} {lecturer.lastName}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text fz="xs" c="dimmed">{lecturer.email}</Text>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          )}
        </Paper>

        {/* Recent Students Panel */}
        <Paper withBorder p="md" radius="md">
          <Title order={4} mb="md">Recently Added Students</Title>
          {recentStudents.length === 0 ? (
            <Text c="dimmed" fz="sm">No students found</Text>
          ) : (
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Student</Table.Th>
                  <Table.Th>Email</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {recentStudents.map((student) => (
                  <Table.Tr key={student.id}>
                    <Table.Td>
                      <Text fz="sm" fw={500}>{student.firstName} {student.lastName}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text fz="xs" c="dimmed">{student.email}</Text>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          )}
        </Paper>
      </SimpleGrid>
    </Box>
  );
};