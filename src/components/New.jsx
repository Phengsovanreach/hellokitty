export default function New() {
  return (
    <>
      <div className="grid w-full grid-cols-2 gap-2 mt-10 md:grid-cols-3">
        <div className="my-3 ">
          <div>
            <img
              src="public/card/card1.png"
              alt=""
              className="object-cover w-full"
            />
          </div>
          <div className="pt-3 ">
            <h1 className="text-[18px] font-medium">Flowline Dresses</h1>
            <p className="mt-2 text-gray-600">woman</p>
            <p className="text-sm font-bold text-green-600">
              $200.00 - $ 300.00
            </p>
          </div>
          <ul className="py-3 w-[70%] md:w-[45%] lg:w-[30%] flex justify-between">
            <li className="px-2 py-1 border-2 rounded-md">M</li>
            <li className="px-2 py-1 border-2 rounded-md">L</li>
            <li className="px-2 py-1 border-2 rounded-md">XL</li>
          </ul>
        </div>
        <div className="my-3 ">
          <div>
            <img
              src="public/card/card2.png"
              alt=""
              className="object-cover w-full"
            />
          </div>
          <div className="pt-3 ">
            <h1 className="text-[18px] font-medium">Flowline Dresses</h1>
            <p className="mt-2 text-gray-600">woman</p>
            <p className="text-sm font-bold text-green-600">
              $200.00 - $ 300.00
            </p>
          </div>
          <ul className="py-3 w-[70%] md:w-[45%] lg:w-[30%] flex justify-between">
            <li className="px-2 py-1 border-2 rounded-md">M</li>
            <li className="px-2 py-1 border-2 rounded-md">L</li>
            <li className="px-2 py-1 border-2 rounded-md">XL</li>
          </ul>
        </div>
        <div className="my-3">
          <div>
            <img
              src="public/card/card3.png"
              alt=""
              className="object-cover w-full"
            />
          </div>
          <div className="pt-3 ">
            <h1 className="text-[18px] font-medium">Flowline Dresses</h1>
            <p className="mt-2 text-gray-600">woman</p>
            <p className="text-sm font-bold text-green-600">
              $200.00 - $ 300.00
            </p>
          </div>
          <ul className="py-3 w-[70%] md:w-[45%] lg:w-[30%] flex justify-between">
            <li className="px-2 py-1 border-2 rounded-md">M</li>
            <li className="px-2 py-1 border-2 rounded-md">L</li>
            <li className="px-2 py-1 border-2 rounded-md">XL</li>
          </ul>
        </div>
      </div>
    </>
  );
}
