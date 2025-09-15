import Benner from "./Benner";
import Bestseller from "./Bestseller";
import Categories from "./Categories";
import New from "./New";
import Order from "./Order";

export default function Main() {
  return (
    <>
      <div className="w-full py-10 px-7">
        <div className="w-full md:flex">
          <div className="md:w-[50%] ">
            <h1 className="text-4xl font-bold text-center md:text-start">
              New Arrivals
            </h1>
            <div className="md:w-full">
              <p className="mt-3 text-center md:text-start">
                Be the first to wear this season’s latest looks. Handpicked and
                freshly styled.
              </p>
            </div>
          </div>
          <div className="md:w-[50%]  flex items-center">
            <div className="flex justify-center w-full py-4 md:justify-end">
              <div className="border-2 border-red-500 px-10 py-3 rounded-[25px] text-red-500 duration-300 hover:bg-red-500 hover:text-white">
                <p className="font-bold">SEE WHAT'S NEW</p>
              </div>
            </div>
          </div>
        </div>

        <New />
        <Categories />
        <Bestseller />
      </div>
      <Benner />
      <Order />
    </>
  );
}
