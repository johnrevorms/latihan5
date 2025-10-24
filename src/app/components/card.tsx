type CardProps = {
  image: string;
  title: string;
};

export default function Card({ image, title }: CardProps) {
  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden", width: 250 }}>
      <img src={image} alt={title} />
      <div style={{ padding: 8 }}>
        <h3 style={{ fontWeight: 700 }}>{title}</h3>
      </div>
    </div>
  );
}
