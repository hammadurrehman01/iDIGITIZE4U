const ResponsiveContainer = ({ children, className }) => {
  return (
    <div
      className={`w-full px-4 md:px-6 lg:px-8 mx-auto max-w-7xl ${className}`}
    >
      {children}
    </div>
  );
};

export default ResponsiveContainer;
