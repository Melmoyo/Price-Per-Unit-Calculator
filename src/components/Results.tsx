import { Scale, Trophy } from "lucide-react";
const Results = () => {
  return (
    <>
      <div className="grid-grid-cols-1  mx-auto max-w-2xl">
        <div className="">
          <div className="flex  justify-between">
            <div className="flex items-center mb-4">
              <Scale className="text-primary" />
              <h2 className="text-2xl">Results</h2>
            </div>
            <div className="bg-muted-foreground rounded-lg p-2 mb-4">
              <button>Metric</button> <button>Imperial</button>
            </div>
          </div>

          <div className="rounded-lg border-2 border-primary flex justify-between p-4 bg-primary/10">
            <div className="flex bg-primary/10 gap-4 my-auto">
              <span className="bg-primary flex justify-center items-center rounded-lg w-25 h-8 gap-x-2">
                {" "}
                <Trophy size={15} />
                <span className="text-sm">Best value</span>
              </span>
              <span className="flex justify-center items-center"> name </span>
            </div>
            <div>
              <div className="text-primary text-xl"> $0.0080/g</div>
              <div className="text-muted-secondary text-md">$4 for 4999g</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Results;
