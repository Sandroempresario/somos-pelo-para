export default function FeatureCard({ title, desc }) {
  return (
    <div className="card p-6">
      <div className="font-bold text-lg">{title}</div>
      <p className="text-neutral-700 mt-2 leading-relaxed">{desc}</p>
    </div>
  );
}
