import React from "react";
import { Card, CardHeader, Typography, useTheme } from "@mui/material";
import useResponsive from "../../hooks/useResponsive";

const CommonCard = ({ children, title, action, ...props }) => {
  const theme = useTheme();
  const text = theme.palette.text;
  const border = theme.palette.border;
  const { isMobile } = useResponsive();
  
  return (
    <Card
      sx={{
        width: isMobile ? "auto" : "362px",
        height: isMobile ? "auto" : "485px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: "6px",
        ...props.sx,
      }}
      {...props}
    >
      {title && (
        <CardHeader
          title={title}
          action={
            action || (
              <Typography
                variant="body2"
                sx={{
                  color: text.disabled,
                  fontSize: "20px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                ⋮
              </Typography>
            )
          }
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pb: 0,
            px: 2,
            "& .MuiCardHeader-title": {
              mb: 0,
              fontSize: "20px",
              fontWeight: 500,
              letterSpacing: "0.15px",
              color: text.secondary,
              opacity: 0.87,
            },
            "& .MuiCardHeader-action": {
              alignSelf: "center",
              mt: 0,
              mr: 0,
              ml: "auto",
            },
            "& .MuiCardContent-root": {
              padding: "0px 16px 16px 16px",
            },
          }}
        />
      )}
      {children}
    </Card>
  );
};

export default CommonCard;
