import React from 'react';
import { Group, Text, Menu, Button, Box } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { IconChevronDown, IconLayoutDashboard, IconLogout, IconUser } from '@tabler/icons-react';

// Common header styles to keep things DRY
const headerStyle = {
  height: '60px',
  borderBottom: '1px solid var(--mantine-color-gray-3)',
  backgroundColor: 'var(--mantine-color-gray-0)',
  padding: '0 16px',
};

// Admin Navbar
export const AdminNavbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <Box style={headerStyle}>
      <Group justify="space-between" h="100%">
        <Text 
          fw={700} 
          c="blue" 
          onClick={() => navigate('/admin')}
          style={{ cursor: 'pointer', fontSize: '1.2rem' }}
        >
          Educore College - Admin Portal
        </Text>

        <Menu shadow="md" width={200} position="bottom-end" radius="md">
          <Menu.Target>
            <Button 
              variant="subtle" 
              color="gray"
              leftSection={<IconUser size={18} />}
              rightSection={<IconChevronDown size={14} />}
            >
              Admin
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item 
              leftSection={<IconLayoutDashboard size={14} />} 
              onClick={() => navigate('/admin')}
            >
              Dashboard
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item 
              color="red" 
              leftSection={<IconLogout size={14} />} 
              onClick={onLogout}
            >
              Logout
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Box>
  );
};

// Lecturer Navbar
export const LecturerNavbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <Box style={headerStyle}>
      <Group justify="space-between" h="100%">
        <Text 
          fw={700} 
          c="blue" 
          onClick={() => navigate('/lecturer')}
          style={{ cursor: 'pointer', fontSize: '1.2rem' }}
        >
          Educore College - Lecturer Portal
        </Text>

        <Menu shadow="md" width={200} position="bottom-end" radius="md">
          <Menu.Target>
            <Button 
              variant="subtle" 
              color="gray"
              leftSection={<IconUser size={18} />}
              rightSection={<IconChevronDown size={14} />}
            >
              Lecturer
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item 
              leftSection={<IconLayoutDashboard size={14} />} 
              onClick={() => navigate('/lecturer')}
            >
              Dashboard
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item 
              color="red" 
              leftSection={<IconLogout size={14} />} 
              onClick={onLogout}
            >
              Logout
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Box>
  );
};

// Student Navbar
export const StudentNavbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <Box style={headerStyle}>
      <Group justify="space-between" h="100%">
        <Text 
          fw={700} 
          c="blue" 
          onClick={() => navigate('/student')}
          style={{ cursor: 'pointer', fontSize: '1.2rem' }}
        >
          Educore College - Student Portal
        </Text>

        <Menu shadow="md" width={200} position="bottom-end" radius="md">
          <Menu.Target>
            <Button 
              variant="subtle" 
              color="gray"
              leftSection={<IconUser size={18} />}
              rightSection={<IconChevronDown size={14} />}
            >
              Student
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item 
              leftSection={<IconLayoutDashboard size={14} />} 
              onClick={() => navigate('/student')}
            >
              Dashboard
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item 
              color="red" 
              leftSection={<IconLogout size={14} />} 
              onClick={onLogout}
            >
              Logout
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Box>
  );
};