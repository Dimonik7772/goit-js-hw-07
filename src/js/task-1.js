const categoriesList = document.querySelector("#categories");
const categoriesItem = categoriesList.querySelectorAll(".item");

console.log(`Number of Categories: ${categoriesItem.length}`);

categoriesItem.forEach((item) => {
   const title = item.querySelector("h2").innerHTML;
   const elementCount = item.querySelectorAll("li").length;
   console.log(`Category : ${title}`);
   console.log(`Elements:${elementCount}`);
});
