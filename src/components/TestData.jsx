import DataPhone from "../data/DataPhone.json";
function TestData() {
  const filterSearch = DataPhone.filter((fs) => {
    return fs.model === "iPhone 16e" && fs.variants.storage?.[1];
  });
  return (
    <div>
      {filterSearch.map((p) => {
        console.log(p);
      })}
    </div>
  );
}

export default TestData;
