import PageHeader from "../components/home/PageHeader";
import FloorSection from "../components/spaces/FloorSection";

const floors = [
  {
    title: "FIRST FLOOR",
    zones: [
      { name: "Basketball Courts", status: "moderate" },
      { name: "Volleyball Courts", status: "available" },
      { name: "Racquetball 1-4", status: "busy" },
      { name: "Front Desk", status: "available" },
    ],
  },
  {
    title: "SECOND FLOOR",
    zones: [
      { name: "Weight Room", status: "busy" },
      { name: "Cardio Floor", status: "moderate" },
      { name: "Stretching Area", status: "available" },
      { name: "Group Fitness A", status: "available" },
    ],
  },
  {
    title: "AQUATICS CENTER",
    zones: [
      { name: "Lap Pool", status: "available" },
      { name: "Leisure Pool", status: "moderate" },
      { name: "Hot Tub", status: "busy" },
      { name: "Sauna", status: "closed" },
    ],
  },
];

export default function Spaces() {
  return (
    <div>
      <PageHeader title="SPACES" />
      <div className="px-4 space-y-4">
        {floors.map((floor) => (
          <FloorSection key={floor.title} {...floor} />
        ))}
      </div>
      <div className="h-8" />
    </div>
  );
}