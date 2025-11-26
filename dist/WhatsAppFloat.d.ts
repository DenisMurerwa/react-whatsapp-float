import React from 'react';
export interface WhatsAppFloatProps {
    phoneNumber: string;
    message?: string;
    position?: 'left' | 'right';
    size?: number;
}
declare const WhatsAppFloat: React.FC<WhatsAppFloatProps>;
export default WhatsAppFloat;
