// Created by 11Hopem
import type { FC } from 'hono/jsx';
import qrcode from 'qrcode-generator';

export const Qr: FC<{ value: string; label: string; size?: number }> = ({ value, label, size = 200 }) => {
  const code = qrcode(0, 'M');
  code.addData(value);
  code.make();
  const count = code.getModuleCount();
  let path = '';
  for (let y = 0; y < count; y++) for (let x = 0; x < count; x++) if (code.isDark(y, x)) path += `M${x + 4} ${y + 4}h1v1h-1z`;
  return <svg class="qr" viewBox={`0 0 ${count + 8} ${count + 8}`} width={size} height={size} role="img" aria-label={label} shape-rendering="crispEdges"><path d={`M0 0h${count + 8}v${count + 8}H0z`} fill="#fff" /><path d={path} fill="#2b2147" /></svg>;
};
