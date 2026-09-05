/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { ClinicTheme } from './types.ts';
import React from 'react';

/**
 * Generates dynamic CSS variables style dictionary for custom clinic branding.
 */
export function generateThemeStyles(theme: ClinicTheme): React.CSSProperties {
  return {
    ['--clinic-primary' as string]: theme.primaryColor,
    ['--clinic-primary-hover' as string]: theme.primaryHoverColor || theme.primaryColor,
    ['--clinic-secondary' as string]: theme.secondaryColor,
    ['--clinic-accent' as string]: theme.accentColor,
    ['--clinic-card' as string]: theme.cardColor,
    ['--clinic-text' as string]: theme.textColor,
    ['--clinic-radius' as string]: theme.borderRadius || '0.75rem',
  } as React.CSSProperties;
}
