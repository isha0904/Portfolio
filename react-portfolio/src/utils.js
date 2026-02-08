export const getImageUrl = (folder,filename) => {
  return new URL(`../assets/${folder}/${filename}`, import.meta.url).href;
};