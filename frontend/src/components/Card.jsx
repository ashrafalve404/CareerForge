export default function Card({ children, className = '', hover = false }) {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-md ${hover ? 'hover:shadow-lg transition-shadow duration-200' : ''} ${className}`}>
      {children}
    </div>
  );
}
