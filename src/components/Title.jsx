const Title = ({ title, subtitle }) => {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-600 mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Title;
