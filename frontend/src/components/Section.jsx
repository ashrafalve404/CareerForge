export default function Section({ children, className = '', background = 'white' }) {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-gray-900 text-white',
  };

  return (
    <section className={`py-20 ${backgrounds[background]} ${className}`}>
      {children}
    </section>
  );
}
