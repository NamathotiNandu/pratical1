import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
} from '@mui/material';
import { Email, Phone, Business, LocationCity } from '@mui/icons-material';
import { User } from '../../types';
import { motion } from 'framer-motion';

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Box display="flex" alignItems="center" mb={2}>
            <Avatar sx={{ width: 56, height: 56, mr: 2, bgcolor: 'primary.main' }}>
              {user.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h6">{user.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                @{user.username}
              </Typography>
            </Box>
          </Box>
          <Box display="flex" flexDirection="column" gap={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <Email fontSize="small" color="action" />
              <Typography variant="body2">{user.email}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Phone fontSize="small" color="action" />
              <Typography variant="body2">{user.phone}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Business fontSize="small" color="action" />
              <Typography variant="body2">{user.company.name}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <LocationCity fontSize="small" color="action" />
              <Typography variant="body2">{user.address.city}</Typography>
            </Box>
          </Box>
          <Box mt={2}>
            <Chip label={user.website} size="small" variant="outlined" />
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default UserCard;
