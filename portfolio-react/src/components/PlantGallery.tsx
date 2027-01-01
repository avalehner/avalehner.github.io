import { plants } from "../data/plants";
import BotanicalLayout from "./BotanicalLayout";
import ProjectPlant from "./ProjectPlant";
import type { PlantTag } from "../types";

export default function PlantGallery({ tag }: { tag?: PlantTag }) {
  const visiblePlants = tag ? plants.filter((plant) => plant.tag.includes(tag)) : plants;

  return (
    <BotanicalLayout>
      {visiblePlants.map((plant) => (
        <ProjectPlant key={plant.imageFile} {...plant} activeTag={tag} />
      ))}
    </BotanicalLayout>
  );
}
