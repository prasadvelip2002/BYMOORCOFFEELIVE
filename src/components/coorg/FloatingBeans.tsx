const beans = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 7.3 + 4) % 98,
  duration: 18 + ((i * 5) % 14),
  delay: (i * 2.4) % 16,
  size: 8 + ((i * 3) % 9),
}));

export function FloatingBeans() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {beans.map((bean, i) => (
        <span
          key={i}
          className="animate-bean-float absolute bottom-[-10vh] block rounded-full bg-accent/45"
          style={{
            left: `${bean.left}%`,
            width: bean.size,
            height: bean.size * 1.35,
            animationDuration: `${bean.duration}s`,
            animationDelay: `${bean.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
