import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  CardActions,
} from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import { Task } from '../../types';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
            <Typography variant="h6" component="div" gutterBottom>
              {task.title}
            </Typography>
            <Chip
              label={task.priority}
              color={getPriorityColor(task.priority)}
              size="small"
            />
          </Box>
          <Typography variant="body2" color="text.secondary" paragraph>
            {task.description}
          </Typography>
          <Box display="flex" gap={1} flexWrap="wrap">
            <Chip
              label={task.status}
              color={getStatusColor(task.status)}
              size="small"
            />
            <Chip
              label={`Due: ${new Date(task.dueDate).toLocaleDateString()}`}
              size="small"
              variant="outlined"
            />
          </Box>
        </CardContent>
        <CardActions>
          <IconButton size="small" onClick={() => onEdit(task)} color="primary">
            <Edit />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(task.id)} color="error">
            <Delete />
          </IconButton>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default TaskCard;
