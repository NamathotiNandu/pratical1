import React from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';
import { useAppSelector } from '../store/hooks';
import { useTaskStats } from '../hooks/useTaskStats';
import TaskChart from '../components/analytics/TaskChart';

const Analytics: React.FC = () => {
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const stats = useTaskStats(tasks);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analytics
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Visualize your task data with interactive charts and insights.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Task Overview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Tasks: <strong>{stats.total}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Completed: <strong>{stats.completed}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              In Progress: <strong>{stats.inProgress}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pending: <strong>{stats.pending}</strong>
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Priority Breakdown
            </Typography>
            <Typography variant="body2" color="text.secondary">
              High Priority: <strong>{stats.highPriority}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Medium Priority: <strong>{stats.mediumPriority}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Low Priority: <strong>{stats.lowPriority}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Completion Rate: <strong>{stats.completionRate}%</strong>
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <TaskChart
        data={{
          pending: stats.pending,
          inProgress: stats.inProgress,
          completed: stats.completed,
          highPriority: stats.highPriority,
          mediumPriority: stats.mediumPriority,
          lowPriority: stats.lowPriority,
        }}
      />
    </Box>
  );
};

export default Analytics;
