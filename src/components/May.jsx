import React, { useState } from 'react';
import { Card, Box, IconButton, Drawer, List, ListItem, ListItemText, ListItemButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu'; // npm install @mui/icons-material
import Furniture from '../assets/Furniture.svg'
const May = () => {
  const [open, setOpen] = useState(false);

  // Menyuni ochish va yopish funksiyasi
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const navLinks = ['Home', 'Services', 'Doctors', 'Products', 'Gallery'];

  return (
    <Card sx={{ 
      p: 4, 
      display: 'flex', 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      backgroundColor: 'white', // xs da yashil rangni olib tashladim, dizayn uchun oq ma'qulroq
      paddingX: { xs: '20px', md: '80px' },
      elevation: 1 
    }}>
      {/* Logo */}
      <img src={Furniture} alt="Logo" style={{ height: '40px' }} />

      {/* Desktop Menu (Faqat md va undan kattalarda ko'rinadi) */}
      <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: '70px' }}>
        {navLinks.map((item) => (
          <a 
            key={item} 
            href="#" 
            className="text-[#333333] text-[14px] hover:text-[blue] transition-colors"
          >
            {item}
          </a>
        ))}
      </Box>

      {/* Mobile Menu Icon (Faqat xs va sm da ko'rinadi) */}
      <IconButton 
        sx={{ display: { xs: 'flex', md: 'none' } }} 
        onClick={toggleDrawer(true)}
      >
        <MenuIcon />
      </IconButton>

      {/* Material UI Drawer (O'ng tarafdan chiquvchi menyu) */}
      <Drawer 
        anchor="right" 
        open={open} 
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: { width: '250px', p: 2 }
        }}
      >
        <List>
          {navLinks.map((text) => (
            <ListItem key={text} disablePadding>
              <ListItemButton onClick={toggleDrawer(false)} component="a" href="#">
                <ListItemText 
                  primary={text} 
                  primaryTypographyProps={{ fontSize: '18px', color: '#333333' }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Card>
  );
};

export default May;