import React, { useState } from 'react'
import { Box, Button, Grid, Typography, Card, CardContent, CardActions, IconButton, Divider } from '@mui/material';
import { Add, ViewList } from '@mui/icons-material';
const TaskUpdate = () => {
    const tasks = [
        {
          title: 'UI Elements Design',
          assignedTo: 'John D.',
          status: 'Ongoing',
        },
        {
          title: 'Project Submission',
          assignedTo: 'Shane Wals & Rudy B.',
          status: 'Ongoing',
        },
        {
          title: 'Front End: Vue JS Part:1',
          assignedTo: 'Max R.',
          status: 'Pending',
        },
        {
          title: 'Front End: Form Validation',
          assignedTo: 'Max R.',
          status: 'Pending',
        },
      ];
    
      const renderTaskCard = (task) => (
        <Card elevation={3} sx={{ margin: 1, borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6">{task.title}</Typography>
            <Typography variant="subtitle2" color="textSecondary">
              - {task.assignedTo}
            </Typography>
          </CardContent>
          <CardActions>
            <Button variant="contained" color="primary" size="small">View</Button>
            <Button
              variant="contained"
              color={task.status === 'Ongoing' ? 'warning' : 'success'}
              size="small"
            >
              {task.status}
            </Button>
          </CardActions>
        </Card>
      );
    
      return (
        <Box sx={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
          
    
          {/* Main Content */}
          <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', padding: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
              <Typography variant="h4">Tasks</Typography>
              <Button startIcon={<Add />} variant="contained" color="primary">
                Add New Group
              </Button>
            </Box>
    
            <Divider sx={{ marginBottom: 2 }} />
    
            {/* Task Groups */}
            <Box>
              <Typography variant="h6" gutterBottom>
                My Tasks
              </Typography>
              <Grid container>
                {tasks.slice(0, 2).map((task, index) => (
                    <Grid item xs={6} sm={6} key={index}>
                    {renderTaskCard(task)}
                  </Grid>
                ))}
              </Grid>
    
              <Typography variant="h6" gutterBottom sx={{ marginTop: 3 }}>
                Pending Tasks
              </Typography>
              <Grid container>
                {tasks.slice(2).map((task, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                    {renderTaskCard(task)}
                  </Grid>
                ))}
              </Grid>
          
            </Box>
          </Box>
        </Box>
      );
    };
      

    export default TaskUpdate;
    