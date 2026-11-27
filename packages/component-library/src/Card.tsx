import { forwardRef } from 'react';
import type { ComponentProps } from 'react';

import { theme } from './theme';
import { View } from './View';

type CardProps = ComponentProps<typeof View>;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, ...props }, ref) => {
    return (
      <View
        {...props}
        ref={ref}
        style={{
          marginTop: 15,
          marginLeft: 12,
          marginRight: 12,
          borderRadius: 18,
          backgroundColor: theme.cardBackground,
          borderColor: theme.cardBorder,
          boxShadow:
            '0 0 0 0.5px rgba(60, 50, 40, 0.1), 0 1px 3px rgba(60, 50, 40, 0.06)',
          ...props.style,
        }}
      >
        <View
          style={{
            borderRadius: 18,
            overflow: 'hidden',
          }}
        >
          {children}
        </View>
      </View>
    );
  },
);

Card.displayName = 'Card';
