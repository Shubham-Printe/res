import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  Box,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { CreditCard, Lock } from '@mui/icons-material';

interface PaymentFormProps {
  onPaymentChange: (isValid: boolean) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onPaymentChange }) => {
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    saveCard: false,
  });

  const handleChange = (field: string) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'saveCard' ? event.target.checked : event.target.value;
    const newData = { ...paymentData, [field]: value };
    setPaymentData(newData);
    
    // Simple validation
    const isValid = 
      newData.cardNumber.length >= 16 &&
      newData.expiryDate.length >= 5 &&
      newData.cvv.length >= 3 &&
      newData.cardholderName.length > 0;
    
    onPaymentChange(isValid);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <CreditCard sx={{ mr: 1 }} />
          <Typography variant="h6">
            Payment Information
          </Typography>
          <Lock sx={{ ml: 'auto', color: 'success.main' }} />
        </Box>
        
        <Box component="form" noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Cardholder Name"
                value={paymentData.cardholderName}
                onChange={handleChange('cardholderName')}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Card Number"
                value={formatCardNumber(paymentData.cardNumber)}
                onChange={(e) => {
                  const formatted = formatCardNumber(e.target.value);
                  setPaymentData({ ...paymentData, cardNumber: formatted });
                  onPaymentChange(formatted.replace(/\s/g, '').length >= 16);
                }}
                inputProps={{ maxLength: 19 }}
                placeholder="1234 5678 9012 3456"
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Expiry Date"
                value={formatExpiryDate(paymentData.expiryDate)}
                onChange={(e) => {
                  const formatted = formatExpiryDate(e.target.value);
                  setPaymentData({ ...paymentData, expiryDate: formatted });
                }}
                inputProps={{ maxLength: 5 }}
                placeholder="MM/YY"
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="CVV"
                value={paymentData.cvv}
                onChange={handleChange('cvv')}
                inputProps={{ maxLength: 4 }}
                type="password"
                placeholder="123"
              />
            </Grid>
            
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={paymentData.saveCard}
                    onChange={handleChange('saveCard')}
                  />
                }
                label="Save this card for future purchases"
              />
            </Grid>
          </Grid>
        </Box>
        
        <Box mt={2} p={2} bgcolor="grey.50" borderRadius={1}>
          <Typography variant="body2" color="text.secondary">
            <Lock sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
            Your payment information is encrypted and secure
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PaymentForm;
