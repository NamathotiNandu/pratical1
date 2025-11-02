import React, { useEffect } from 'react';
import { Box, Typography, Grid, TextField } from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { loadUsers } from '../features/users/usersSlice';
import UserCard from '../components/users/UserCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const Users: React.FC = () => {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.users);
  const [searchQuery, setSearchQuery] = React.useState('');

  useEffect(() => {
    if (users.length === 0) {
      dispatch(loadUsers());
    }
  }, [dispatch, users.length]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner message="Loading users..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Browse and manage user information from the external API.
      </Typography>

      <Box mb={3}>
        <TextField
          fullWidth
          label="Search Users"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, email, or username..."
        />
      </Box>

      <Grid container spacing={3}>
        {filteredUsers.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <UserCard user={user} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Users;
