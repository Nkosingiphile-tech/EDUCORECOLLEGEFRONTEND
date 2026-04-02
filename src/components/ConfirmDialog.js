import React from "react";
import { Modal, Button, Text, Group } from "@mantine/core";

const ConfirmDialog = ({ show, title, message, onConfirm, onCancel }) => {
  return (
    <Modal
      opened={show}
      onClose={onCancel}
      title={title || "Confirm Action"}
      centered
      // These replace Bootstrap's backdrop="static" and keyboard={false}
      closeOnClickOutside={false}
      closeOnEscape={false}
    >
      <Text size="sm" mb="xl">
        {message}
      </Text>
      
      <Group justify="flex-end">
        <Button variant="default" onClick={onCancel}>
          Cancel
        </Button>
        <Button color="red" onClick={onConfirm}>
          Confirm
        </Button>
      </Group>
    </Modal>
  );
};

export default ConfirmDialog;