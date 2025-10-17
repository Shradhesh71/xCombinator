interface XAppleIconProps {
  size?: string;
  textSize?: string;
}

export default function XAppleIcon({ size = 'w-8 h-8', textSize = 'text-sm' }: XAppleIconProps) {
  return (
    <div className={`${size} relative flex items-center justify-center`}>
      <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-pink-500 rounded-full opacity-90"></div>
      <span className={`relative ${textSize} font-bold text-white z-10`}>x</span>
    </div>
  );
}
