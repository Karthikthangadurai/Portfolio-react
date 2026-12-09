
const sparks = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 12) * 0.4}s`,
  duration: `${3 + (i % 6)}s`,
  size: `${2 + (i % 4)}px`,
}));

export default function SparkBackground() {
  return (
    <div className="spark-background" aria-hidden="true">
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="spark"
          style={{
            left: spark.left,
            top: spark.top,
            animationDelay: spark.delay,
            animationDuration: spark.duration,
            width: spark.size,
            height: spark.size,
          }}
        />
      ))}
    </div>
  );
}
