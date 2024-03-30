export default function Page({params}) {
  let title = params.slug;
  if(title.includes("-")) {
    title = title.replaceAll("-", " ");
  }

  let newTitle = title.split(" ").map(item => {
    return item.replace(item[0], item[0].toUpperCase());
  }).join(" ");
  console.log(newTitle)

  return <h1 className="text-3xl font-bold m-3">{newTitle}</h1>
}