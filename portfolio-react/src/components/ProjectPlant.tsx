type ProjectPlantProps = {
  name: string;
  siteUrl: string;
  imageFile: string;
};

export default function ProjectPlant({
  name,
  siteUrl,
  imageFile,
}: ProjectPlantProps) {
  return (
    <a href={siteUrl}>
      <img src={`${import.meta.env.BASE_URL}plant-images/${imageFile}`} alt={name} />
    </a>
  );
}
