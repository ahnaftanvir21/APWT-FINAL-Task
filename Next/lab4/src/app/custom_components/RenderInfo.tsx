export default function RenderInfo({ label }: { label: string }) {
  return (
    <p>
      {label} - {new Date().toLocaleTimeString()}
    </p>
  );
}
