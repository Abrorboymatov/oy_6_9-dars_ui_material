import { Card, Paper, InputBase,Button, Typography, Box, Stack } from '@mui/material';



export default function List () {


    return (
         

    <Card sx={{
        p: 4,
        display: 'flex',
        flexDirection: { xs: 'column' }, // Mobil versiyada ustun, kompyuterda qator
        justifyContent: 'center',
        alignItems: 'center',
        paddingX: { xs: 4, md: '80px' },
        gap: 1,
        backgroundColor: '#F2F5FF', // Agar foni bor bo'lsa
      }}>
        <Typography 
              variant="h3" 
              sx={{ 
                color: '#000000', 
                fontSize: '32px', 
                fontWeight: 600 
              }}
            >
              Join Our Mailing List
            </Typography>


            <Typography 
      variant="body1" 
      sx={{ 
        color: '#666666', 
        fontSize: '20px', 
        lineHeight: 1.6 
      }}
    >
   Sign up to receive inspiration, product updates, <br /> and special offers from our team.
    </Typography>

    <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
      {/* Paper komponenti oq fon va chegara (border) uchun xizmat qiladi */}
      <Paper
        component="form"
        elevation={0}
        sx={{
          display: 'flex',
          alignItems: 'center',
          width: 400,
          border: '1px solid #ced4da', // Rasmda ko'ringan chegara rangi
          borderRadius: '4px',       // Burchaklarni bir oz yumshatish
          overflow: 'hidden',        // Tugmani burchaklarini Paper bilan moslash uchun
        }}
      >
        <InputBase
          sx={{ ml: 2, flex: 1, fontSize: '16px' }}
          placeholder="example@gmail.com"
          inputProps={{ 'aria-label': 'email address' }}
        />
        
        <Button 
          type="submit"
          variant="contained"
          disableElevation
          sx={{
            backgroundColor: '#004a7c', 
            color: 'white',
            px: 4,
            py: 1.5,
            borderRadius: 0,            
            fontWeight: 'bold',
            textTransform: 'none',     
            '&:hover': {
              backgroundColor: '#00365b',
            },
          }}
        >
          Submit
        </Button>
      </Paper>
    </Box>
       
    </Card>
    )
}