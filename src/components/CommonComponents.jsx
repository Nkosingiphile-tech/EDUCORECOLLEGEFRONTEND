import React from 'react';
import { 
  Modal, 
  Button, 
  Table, 
  TextInput, 
  Loader, 
  Alert, 
  Group, 
  Text, 
  Center, 
  ActionIcon, 
  Tooltip
} from '@mantine/core';
import { 
  IconSearch, 
  IconEye, 
  IconEdit, 
  IconTrash, 
  IconCheck, 
  IconAlertCircle, 
  IconInfoCircle 
} from '@tabler/icons-react';

// Generic Modal Component
export const GenericModal = ({ show, onHide, title, children, size = "md" }) => {
  return (
    <Modal opened={show} onClose={onHide} title={title} size={size} centered>
      {children}
    </Modal>
  );
};

// Generic Form Modal Component
export const FormModal = ({ show, onHide, title, onSubmit, children, submitText = "Save" }) => {
  return (
    <Modal opened={show} onClose={onHide} title={title} size="lg" centered>
      <form onSubmit={onSubmit}>
        {children}
        <Group justify="flex-end" mt="xl">
          <Button variant="default" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit">
            {submitText}
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

// Table Component
export const DataTable = ({ 
  columns, 
  data, 
  onEdit, 
  onDelete, 
  onView, 
  emptyMessage = "No data available",
  showActions = true 
}) => {
  const rows = data.length === 0 ? (
    <Table.Tr>
      <Table.Td colSpan={columns.length + (showActions ? 1 : 0)} ta="center" c="dimmed" py="xl">
        {emptyMessage}
      </Table.Td>
    </Table.Tr>
  ) : (
    data.map((row, rowIndex) => (
      <Table.Tr key={rowIndex}>
        {columns.map((col, colIndex) => (
          <Table.Td key={colIndex}>
            {col.render ? col.render(row[col.key], row) : row[col.key]}
          </Table.Td>
        ))}
        {showActions && (
          <Table.Td>
            <Group gap="xs" wrap="nowrap">
              {onView && (
                <Tooltip label="View details">
                  <ActionIcon variant="light" color="blue" onClick={() => onView(row)}>
                    <IconEye size={16} stroke={1.5} />
                  </ActionIcon>
                </Tooltip>
              )}
              {onEdit && (
                <Tooltip label="Edit">
                  <ActionIcon variant="light" color="yellow" onClick={() => onEdit(row)}>
                    <IconEdit size={16} stroke={1.5} />
                  </ActionIcon>
                </Tooltip>
              )}
              {onDelete && (
                <Tooltip label="Delete">
                  <ActionIcon variant="light" color="red" onClick={() => onDelete(row)}>
                    <IconTrash size={16} stroke={1.5} />
                  </ActionIcon>
                </Tooltip>
              )}
            </Group>
          </Table.Td>
        )}
      </Table.Tr>
    ))
  );

  return (
    <Table.ScrollContainer minWidth={500}>
      <Table striped highlightOnHover verticalSpacing="sm">
        <Table.Thead>
          <Table.Tr>
            {columns.map((col, index) => (
              <Table.Th key={index}>{col.header}</Table.Th>
            ))}
            {showActions && <Table.Th>Actions</Table.Th>}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
};

// Search Input Component
export const SearchBox = ({ placeholder, value, onChange, onSearch }) => {
  return (
    <Group gap="sm" mb="md" align="flex-end">
      <TextInput
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
        leftSection={<IconSearch size={16} stroke={1.5} />}
        style={{ flex: 1 }}
      />
      {/* Only render search button if an onSearch function is provided */}
      {onSearch && (
        <Button onClick={onSearch}>
          Search
        </Button>
      )}
    </Group>
  );
};

// Loading Spinner Component
export const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <Center p="xl">
      <Group>
        <Loader size="sm" type="oval" />
        <Text c="dimmed" size="sm fw={500}">{message}</Text>
      </Group>
    </Center>
  );
};

// Alert Message Component
export const AlertMessage = ({ variant = "info", message, onClose }) => {
  // Map Bootstrap variants to Mantine colors and Tabler icons
  const config = {
    success: { color: "green", icon: <IconCheck size={18} /> },
    danger: { color: "red", icon: <IconAlertCircle size={18} /> },
    warning: { color: "yellow", icon: <IconAlertCircle size={18} /> },
    info: { color: "blue", icon: <IconInfoCircle size={18} /> },
  };

  const alertConfig = config[variant] || config.info;

  return (
    <Alert 
      variant="light" 
      color={alertConfig.color} 
      icon={alertConfig.icon} 
      withCloseButton 
      onClose={onClose} 
      mb="md"
    >
      {message}
    </Alert>
  );
};
