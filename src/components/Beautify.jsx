import { Card, Button, Typography, Box, Stack } from '@mui/material';
import shapka from '../assets/shapka.png'


export default function () {


    return (
        <Card 
  elevation={0} // Soyani olib tashlash yoki o'zingizga moslash uchun
  sx={{
    p: 4,
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' }, // Mobil versiyada ustun, kompyuterda qator
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingX: { xs: 2, md: '80px' },
    gap: 4,
    backgroundColor: '#F9F9F9', // Agar foni bor bo'lsa
  }}
>
  <Stack 
    direction="column" 
    spacing={2} 
    sx={{ maxWidth: { md: '500px' } }}
  >
    <Typography 
      variant="h3" 
      sx={{ 
        color: '#333333', 
        fontSize: '32px', 
        fontWeight: 600 
      }}
    >
      Beautify Your Space
    </Typography>

    <Typography 
      variant="body1" 
      sx={{ 
        color: '#666666', 
        fontSize: '20px', 
        lineHeight: 1.6 
      }}
    >
      Do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
    </Typography>

    <Button 
      variant='contained' 
      sx={{
        maxWidth: '229px',
        borderRadius: '50px',
        paddingY: '12px',
        backgroundColor: '#B88E2F', // Odatda dizaynga mos jigar rang yoki asosiy rang
        '&:hover': {
          backgroundColor: '#96742d', // Hover holati
        },
        textTransform: 'none' // Shriftlar hammasi katta harf bo'lib ketmasligi uchun
      }}
    > 
      Learn More
    </Button> 
  </Stack>

  <Box
    component="img"
    src={shapka}
    alt="Furniture"
    sx={{
      maxWidth: '100%',
      height: 'auto',
      borderRadius: '8px'
    }}
  />
</Card>

    )
}