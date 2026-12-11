import DataPhone from "../data/DataPhone.json";
function TestData() {
  const filterSearch = DataPhone.filter((fs) => {
    return fs.model === "iPhone 16e" && fs.variants[1].price_usd != null;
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
