import React from 'react';
import {
  CardContent,
  List,
  Typography,
  Box,
  useTheme,
} from '@mui/material';
import CommonCard from '../components/common/CommonCard';
import ListItemRow from '../components/common/ListItemRow';
import { TRANSACTIONS_DATA } from '../constants/transactions';
import { images } from '../assets/index';

const TransactionCard = () => {
  const theme = useTheme();
  const text = theme.palette.text;
  const transactions = TRANSACTIONS_DATA;

  return (
    <CommonCard title="Transactions">
      <CardContent>
        <List sx={{ py: 0 }}>
          {transactions.map((transaction) => {
            const isPositive = transaction.amount.startsWith('+');
            return (
              <ListItemRow
                key={transaction.id}
                icon={transaction.icon}
                title={transaction.name}
                subtitle={transaction.label}
                rightContent={
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: text.secondary,
                        lineHeight: '20px',
                        letterSpacing: '0.15px',
                      }}
                    >
                      {transaction.amount}
                    </Typography>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img src={isPositive ? images?.SuccessArrow : images?.FailArrow} alt={isPositive ? 'success' : 'fail'} style={{ width: '12px', height: '12px', objectFit: 'contain' }} />
                    </Box>
                  </>
                }
              />
            );
          })}
        </List>
      </CardContent>
    </CommonCard>
  );
};

export default TransactionCard;
