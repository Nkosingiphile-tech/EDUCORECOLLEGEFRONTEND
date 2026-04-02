import React, { useState } from 'react';
import {
  IconLayoutDashboard,
  IconBuildingCommunity, // The new Department Icon
  IconUsersGroup,
  IconBriefcase, 
  IconBook,
  IconBooks,
  IconLogout,
  IconSettings,
} from '@tabler/icons-react';
import { SegmentedControl, Text, Group } from '@mantine/core';
import classes from './NavbarSegmented.module.css';

// Organized into logical sections
const tabs = {
  management: [
    { link: 'overview', label: 'Overview', icon: IconLayoutDashboard },
    { link: 'departments', label: 'Departments', icon: IconBuildingCommunity }, // <--- NEW LINK!
    { link: 'lecturers', label: 'Lecturers', icon: IconBriefcase }, 
    { link: 'students', label: 'Students', icon: IconUsersGroup },
  ],
  academic: [
    { link: 'courses', label: 'Courses', icon: IconBook },
    { link: 'modules', label: 'Modules', icon: IconBooks },
    { link: 'settings', label: 'Settings', icon: IconSettings },
  ],
};

export function AdminSidebar({ activeTab, setActiveTab, onLogout }) {
  const [section, setSection] = useState('management');

  const links = tabs[section].map((item) => (
    <a
      className={classes.link}
      data-active={item.link === activeTab || undefined}
      href={`#${item.link}`}
      key={item.label}
      onClick={(event) => {
        event.preventDefault();
        setActiveTab(item.link);
      }}
    >
      <item.icon className={classes.linkIcon} stroke={1.5} />
      <span>{item.label}</span>
    </a>
  ));

  return (
    <nav className={classes.navbar}>
      <div>
        <Group mb="xl" pl="xs">
          <img
            src="/images/educore-logo.png"
            alt="Educore College Logo"
            width="40"
            height="40"
          />
          <div>
            <Text fw={700} size="sm" c="blue" style={{ lineHeight: 1 }}>
              Educore College
            </Text>
            <Text size="xs" c="dimmed">
              Admin Portal
            </Text>
          </div>
        </Group>

        <SegmentedControl
          value={section}
          onChange={(value) => setSection(value)}
          transitionTimingFunction="ease"
          fullWidth
          data={[
            { label: 'Management', value: 'management' },
            { label: 'Academic', value: 'academic' },
          ]}
        />
      </div>

      <div className={classes.navbarMain}>{links}</div>

      <div className={classes.footer}>
        <a 
          href="#" 
          className={classes.link} 
          onClick={(event) => {
            event.preventDefault();
            if (onLogout) onLogout();
          }}
        >
          <IconLogout className={classes.linkIcon} stroke={1.5} />
          <span>Logout</span>
        </a>
      </div>
    </nav>
  );
}