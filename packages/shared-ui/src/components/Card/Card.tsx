import React from "react";
import {
  Card as MuiCard,
  CardProps as MuiCardProps,
  styled,
} from "@mui/material";

export interface CardProps extends Omit<MuiCardProps, "variant"> {
  variant?: "elevated" | "outlined" | "filled";
  padding?: "none" | "small" | "medium" | "large";
}

interface StyledCardProps {
  variant?: "elevated" | "outlined" | "filled";
  padding?: "none" | "small" | "medium" | "large";
}

const StyledCard = styled(MuiCard)<StyledCardProps>(({
  theme,
  variant,
  padding,
}) => {
  const cardVariant = variant as "elevated" | "outlined" | "filled";
  const cardPadding = padding as "none" | "small" | "medium" | "large";

  return {
    borderRadius: 12,

    ...(cardVariant === "elevated" && {
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      border: "none",
    }),

    ...(cardVariant === "outlined" && {
      boxShadow: "none",
      border: `1px solid ${theme.palette.divider}`,
    }),

    ...(cardVariant === "filled" && {
      boxShadow: "none",
      backgroundColor: theme.palette.background.default,
      border: "none",
    }),

    "& .MuiCardContent-root": {
      ...(cardPadding === "none" && {
        padding: 0,
        "&:last-child": {
          paddingBottom: 0,
        },
      }),
      ...(cardPadding === "small" && {
        padding: theme.spacing(2),
        "&:last-child": {
          paddingBottom: theme.spacing(2),
        },
      }),
      ...(cardPadding === "medium" && {
        padding: theme.spacing(3),
        "&:last-child": {
          paddingBottom: theme.spacing(3),
        },
      }),
      ...(cardPadding === "large" && {
        padding: theme.spacing(4),
        "&:last-child": {
          paddingBottom: theme.spacing(4),
        },
      }),
    },
  };
});

export const Card: React.FC<CardProps> = ({
  variant = "elevated",
  padding = "medium",
  children,
  ...props
}) => {
  const muiVariant = variant === "outlined" ? "outlined" : undefined;
  const elevation = variant === "elevated" ? 4 : 0;

  return (
    <StyledCard variant={muiVariant} elevation={elevation} {...props}>
      {children}
    </StyledCard>
  );
};
