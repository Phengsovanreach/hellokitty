const categories = [
  { name: "Mens Wear", image: "/card/pic1.png", link: "/mens" },
  { name: "Womens Wear", image: "/card/pic2.png", link: "/womens" },
  { name: "Kids Wear", image: "/card/pic3.png", link: "/kids" },
  { name: "Accessories", image: "/card/pic4.png", link: "/accessories" },
  // { name: "Kinds Waer", image: "/card/best1.png", link: "/kids" },
];

export default function Categories() {
  return (
    <section className="w-full px-4 py-8 bg-pink-100 sm:px-6">
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
          Our Categories
        </h2>
        <p className="max-w-3xl text-base md:text-lg lg:text-xl ">
          Explore a wide range of styles, handpicked to suit every taste and
          need.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 mx-auto sm:grid-cols-2 max-w-7xl ">
        {categories.map((category, index) => (
          <div
            key={index}
            className="relative overflow-hidden transition-transform duration-300 shadow-md border- rounded-2xl hover:scale-105"
            style={{
              backgroundImage: `url(${category.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "300px",
              border: "1px solid black",
            }}
          >
            <div className="absolute bottom-0 w-5/6 p-3 transform -translate-x-1/2 bg-white sadow-lg left-1/2 rounded-b-xl rounded-t-md md:p-4">
              <h3 className="text-sm font-bold text-center text-gray-800 md:text-base">
                {category.name}
              </h3>
              <a
                href={category.link}
                className="block mt-1 text-xs font-medium text-center text-red-600 md:text-sm hover:underline"
                aria-label={`Shop ${category.name}`}
              >
                Shop Now
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
