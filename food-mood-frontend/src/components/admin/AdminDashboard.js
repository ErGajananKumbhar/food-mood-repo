// components/admin/AdminDashboard.js - Updated with Material-UI
import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Container
} from '@mui/material';
import AddProduct from "./AddProduct";
import ProductList from "./ProductList";
import UpdateProduct from "./UpdateProduct";
import OrderList from "./OrderList";

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        {/* Header */}
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Admin Dashboard
        </Typography>

        {/* Navigation Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleChange} centered>
            <Tab label="View Products" />
            <Tab label="Add Product" />
            <Tab label="Update Product" />
            <Tab label="Manage Orders" />
          </Tabs>
        </Box>

        {/* Tab Content */}
        <TabPanel value={activeTab} index={0}>
          <ProductList />
        </TabPanel>
        <TabPanel value={activeTab} index={1}>
          <AddProduct />
        </TabPanel>
        <TabPanel value={activeTab} index={2}>
          <UpdateProduct />
        </TabPanel>
        <TabPanel value={activeTab} index={3}>
          <OrderList />
        </TabPanel>
      </Paper>
    </Container>
  );
}